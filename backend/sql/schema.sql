-- =====================================================================================
-- PRODUCTION SCHEMA: COMPLETE DATING APP WITH BLIND DATE FEATURE
-- =====================================================================================
-- Version: 2.0
-- Last Updated: 2026-01-14
-- 
-- FLOW OVERVIEW:
-- 1. Phone Signup (Indian numbers only: +91)
-- 2. OTP Verification → is_verified = true
-- 3. Email + Password Setup → Supabase Auth user created
-- 4. Email Verification → is_email_verified = true
-- 5. Profile Setup (name, age, bio, photos)
-- 6. Main Feed → Swipe/Like/Dislike
-- 7. Matches → When mutual like
-- 8. Messaging → Between matched users
-- 9. Blind Date → AI-matched based on profiles, location, preferences
--
-- EDGE CASES HANDLED:
-- - OTP expiry, wrong attempts, resend cooldown
-- - Phone number format validation (Indian +91)
-- - Email already taken scenarios
-- - Profile incomplete states
-- - Photo upload failures (pending/failed states)
-- - User blocking/reporting
-- - Blind date cancellation, no-show tracking
-- - Location-based matching
-- - Verified users only for blind dates
-- - Message delivery states
-- - Match/unmatch scenarios
-- =====================================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis"; -- For location-based queries (optional but recommended)

-- =====================================================================================
-- SECTION 1: AUTHENTICATION & VERIFICATION
-- =====================================================================================

-- -------------------------------------------------------------------------
-- 1.1 PHONE VERIFICATIONS (Ephemeral - OTP Session)
-- -------------------------------------------------------------------------
-- Purpose: Tracks OTP process. User must verify phone before creating account.
-- Edge Cases:
--   - User enters wrong number → goes back, new OTP sent (old record updated via UPSERT)
--   - OTP expires (10 min default) → must request new one
--   - Too many attempts → rate limited (tracked via attempts_count)
--   - User verifies → is_verified = true, verification_id passed to next step
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.phone_verifications CASCADE;
CREATE TABLE public.phone_verifications (
    verification_id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    phone_number text NOT NULL,
    otp_code text NOT NULL,
    
    is_verified boolean DEFAULT false,
    verified_at timestamp with time zone,
    expires_at timestamp with time zone NOT NULL,
    
    -- Security: Rate limiting
    attempts_count integer DEFAULT 0,
    last_attempt_at timestamp with time zone,
    resend_count integer DEFAULT 0,
    last_resend_at timestamp with time zone,
    
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    
    -- One active verification per phone (UPSERT friendly)
    CONSTRAINT phone_verifications_phone_key UNIQUE (phone_number),
    
    -- Indian phone number validation: +91 followed by 10 digits
    CONSTRAINT valid_indian_phone CHECK (phone_number ~ '^\+91[6-9][0-9]{9}$')
);

-- RLS: Only Backend (Service Role) can access
ALTER TABLE public.phone_verifications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Service Role Only" ON public.phone_verifications;
CREATE POLICY "Service Role Only" ON public.phone_verifications 
    FOR ALL USING (false) WITH CHECK (false);
-- Note: Service Role bypasses RLS automatically

-- Index for quick lookups
CREATE INDEX IF NOT EXISTS idx_phone_verifications_phone ON public.phone_verifications(phone_number);
CREATE INDEX IF NOT EXISTS idx_phone_verifications_expires ON public.phone_verifications(expires_at);

-- -------------------------------------------------------------------------
-- 1.2 USERS (Core Identity - Private Data)
-- -------------------------------------------------------------------------
-- Purpose: Central user record linked to Supabase Auth.
-- Edge Cases:
--   - Phone already registered → error on signup
--   - Email already taken → error from Supabase Auth
--   - Account banned → is_banned = true, reason stored
--   - Account deleted → CASCADE deletes related data
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.users CASCADE;
CREATE TABLE public.users (
    id uuid NOT NULL PRIMARY KEY,
    phone_number text UNIQUE NOT NULL,
    email text UNIQUE NOT NULL,
    
    -- Verification Status
    is_phone_verified boolean DEFAULT true,  -- Proven via OTP
    is_email_verified boolean DEFAULT false, -- Via Supabase email link
    
    -- Account Status
    is_active boolean DEFAULT true,
    is_banned boolean DEFAULT false,
    ban_reason text,
    banned_at timestamp with time zone,
    banned_until timestamp with time zone, -- NULL = permanent
    
    -- Profile Completion Tracking
    is_profile_complete boolean DEFAULT false,
    profile_completed_at timestamp with time zone,
    
    -- Preferences (for AI matching)
    preferred_gender text, -- 'male', 'female', 'any'
    preferred_age_min integer DEFAULT 18,
    preferred_age_max integer DEFAULT 50,
    max_distance_km integer DEFAULT 50,
    
    -- Last Activity (for online status, feeds)
    last_active_at timestamp with time zone DEFAULT now(),
    
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT users_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE,
    CONSTRAINT valid_age_range CHECK (preferred_age_min >= 18 AND preferred_age_max >= preferred_age_min),
    CONSTRAINT valid_distance CHECK (max_distance_km > 0 AND max_distance_km <= 500)
);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users view own data" ON public.users;
DROP POLICY IF EXISTS "Users update own data" ON public.users;
CREATE POLICY "Users view own data" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own data" ON public.users FOR UPDATE USING (auth.uid() = id);

CREATE INDEX IF NOT EXISTS idx_users_phone ON public.users(phone_number);
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_active ON public.users(is_active, is_banned);

-- =====================================================================================
-- SECTION 2: PROFILE & MEDIA
-- =====================================================================================

-- -------------------------------------------------------------------------
-- 2.1 PROFILES (Public Persona - Visible to Others)
-- -------------------------------------------------------------------------
-- Purpose: Dating profile data shown to other users.
-- Edge Cases:
--   - Incomplete profile → user can't access feed until complete
--   - Missing required fields handled via NOT NULL or frontend validation
--   - Bio too long → CHECK constraint
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.profiles CASCADE;
CREATE TABLE public.profiles (
    id uuid NOT NULL PRIMARY KEY,
    
    -- Basic Info
    full_name text NOT NULL,
    display_name text, -- Optional nickname
    date_of_birth date NOT NULL,
    gender text NOT NULL, -- 'male', 'female', 'other'
    
    -- Bio & Interests
    bio text,
    interests text[], -- Array of interests/tags
    looking_for text, -- 'relationship', 'friendship', 'casual', etc.
    
    -- Location (for proximity matching)
    city text,
    state text,
    country text DEFAULT 'India',
    latitude decimal(10, 8),
    longitude decimal(11, 8),
    location_updated_at timestamp with time zone,
    
    -- Computed age (for queries) - Use a trigger or compute on read
    -- age integer GENERATED ALWAYS AS (EXTRACT(YEAR FROM age(date_of_birth))) STORED,
    
    -- Visibility Settings
    is_visible boolean DEFAULT true, -- Hide from feed temporarily
    is_profile_revealed boolean DEFAULT false, -- For blind date: reveal after match
    
    -- Voice Bio
    voice_bio_url text,
    voice_bio_duration_seconds integer,
    
    -- Verification Badge
    is_verified_profile boolean DEFAULT false, -- Photo verification, etc.
    verified_at timestamp with time zone,
    
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT valid_gender CHECK (gender IN ('male', 'female', 'other')),
    CONSTRAINT valid_bio_length CHECK (char_length(bio) <= 500),
    CONSTRAINT valid_coordinates CHECK (
        (latitude IS NULL AND longitude IS NULL) OR 
        (latitude BETWEEN -90 AND 90 AND longitude BETWEEN -180 AND 180)
    )
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read" ON public.profiles;
DROP POLICY IF EXISTS "Owner Write" ON public.profiles;
DROP POLICY IF EXISTS "Owner Insert" ON public.profiles;
CREATE POLICY "Public Read" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Owner Write" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Owner Insert" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE INDEX IF NOT EXISTS idx_profiles_gender ON public.profiles(gender);
CREATE INDEX IF NOT EXISTS idx_profiles_city ON public.profiles(city);
CREATE INDEX IF NOT EXISTS idx_profiles_visible ON public.profiles(is_visible);
CREATE INDEX IF NOT EXISTS idx_profiles_location ON public.profiles(latitude, longitude);

-- -------------------------------------------------------------------------
-- 2.2 USER PHOTOS (Profile Pictures)
-- -------------------------------------------------------------------------
-- Purpose: Store multiple photos per user. Main photo + gallery.
-- Edge Cases:
--   - Upload fails → status = 'failed', retry mechanism
--   - Image moderation → is_approved flag
--   - At least 1 photo required → enforce in app logic
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.user_photos CASCADE;
CREATE TABLE public.user_photos (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid NOT NULL,
    
    photo_url text NOT NULL,
    storage_path text, -- Path in Supabase Storage bucket
    
    is_main boolean DEFAULT false, -- Main profile photo
    display_order integer DEFAULT 0, -- For gallery ordering
    
    -- Moderation
    status text DEFAULT 'pending', -- 'pending', 'approved', 'rejected', 'failed'
    moderation_note text,
    moderated_at timestamp with time zone,
    
    -- Metadata
    file_size_bytes integer,
    width integer,
    height integer,
    
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT user_photos_user_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT valid_status CHECK (status IN ('pending', 'approved', 'rejected', 'failed'))
);

ALTER TABLE public.user_photos ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Approved" ON public.user_photos;
DROP POLICY IF EXISTS "Owner Full Access" ON public.user_photos;
CREATE POLICY "Public Read Approved" ON public.user_photos 
    FOR SELECT USING (status = 'approved' OR user_id = auth.uid());
CREATE POLICY "Owner Full Access" ON public.user_photos 
    FOR ALL USING (user_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_user_photos_user ON public.user_photos(user_id);
CREATE INDEX IF NOT EXISTS idx_user_photos_main ON public.user_photos(user_id, is_main) WHERE is_main = true;

-- =====================================================================================
-- SECTION 3: SWIPE, LIKES & MATCHES
-- =====================================================================================

-- -------------------------------------------------------------------------
-- 3.1 SWIPES (User Actions - Like/Dislike/Superlike)
-- -------------------------------------------------------------------------
-- Purpose: Track every swipe action for analytics and matching.
-- Edge Cases:
--   - User swipes same person again → UPSERT updates existing record
--   - Daily swipe limit → count by created_at date
--   - Undo feature → is_active = false
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.swipes CASCADE;
CREATE TABLE public.swipes (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    swiper_id uuid NOT NULL,
    swiped_id uuid NOT NULL,
    
    action text NOT NULL, -- 'like', 'dislike', 'superlike'
    is_active boolean DEFAULT true, -- For undo feature
    
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT swipes_swiper_fkey FOREIGN KEY (swiper_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT swipes_swiped_fkey FOREIGN KEY (swiped_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT valid_action CHECK (action IN ('like', 'dislike', 'superlike')),
    CONSTRAINT no_self_swipe CHECK (swiper_id != swiped_id),
    CONSTRAINT unique_swipe UNIQUE (swiper_id, swiped_id)
);

ALTER TABLE public.swipes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users view own swipes" ON public.swipes;
DROP POLICY IF EXISTS "Users create swipes" ON public.swipes;
CREATE POLICY "Users view own swipes" ON public.swipes 
    FOR SELECT USING (swiper_id = auth.uid());
CREATE POLICY "Users create swipes" ON public.swipes 
    FOR INSERT WITH CHECK (swiper_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_swipes_swiper ON public.swipes(swiper_id);
CREATE INDEX IF NOT EXISTS idx_swipes_swiped ON public.swipes(swiped_id);
CREATE INDEX IF NOT EXISTS idx_swipes_match_check ON public.swipes(swiped_id, swiper_id, action) WHERE action IN ('like', 'superlike');

-- -------------------------------------------------------------------------
-- 3.2 MATCHES (Mutual Likes)
-- -------------------------------------------------------------------------
-- Purpose: Created when both users like each other.
-- Edge Cases:
--   - One user unlikes → status = 'unmatched'
--   - User blocks → status = 'blocked'
--   - Notify both users on new match
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.matches CASCADE;
CREATE TABLE public.matches (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    user1_id uuid NOT NULL,
    user2_id uuid NOT NULL,
    
    status text DEFAULT 'active', -- 'active', 'unmatched', 'blocked'
    
    -- Who initiated unmatch/block
    ended_by uuid,
    end_reason text,
    
    -- Timestamps
    matched_at timestamp with time zone DEFAULT now(),
    ended_at timestamp with time zone,
    
    -- Last message tracking (for sorting)
    last_message_at timestamp with time zone,
    
    CONSTRAINT matches_user1_fkey FOREIGN KEY (user1_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT matches_user2_fkey FOREIGN KEY (user2_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT valid_match_status CHECK (status IN ('active', 'unmatched', 'blocked')),
    CONSTRAINT no_self_match CHECK (user1_id != user2_id),
    -- Ensure user1_id < user2_id for consistent ordering (prevents duplicate matches)
    CONSTRAINT ordered_users CHECK (user1_id < user2_id)
);

ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users view own matches" ON public.matches;
CREATE POLICY "Users view own matches" ON public.matches 
    FOR SELECT USING (user1_id = auth.uid() OR user2_id = auth.uid());
CREATE POLICY "Users update own matches" ON public.matches 
    FOR UPDATE USING (user1_id = auth.uid() OR user2_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_matches_user1 ON public.matches(user1_id);
CREATE INDEX IF NOT EXISTS idx_matches_user2 ON public.matches(user2_id);
CREATE INDEX IF NOT EXISTS idx_matches_active ON public.matches(status) WHERE status = 'active';

-- =====================================================================================
-- SECTION 4: MESSAGING
-- =====================================================================================

-- -------------------------------------------------------------------------
-- 4.1 MESSAGES (Chat Messages)
-- -------------------------------------------------------------------------
-- Purpose: Direct messages between matched users.
-- Edge Cases:
--   - Message to non-match → blocked by RLS
--   - Message deleted → is_deleted = true (soft delete)
--   - Read receipts → read_at timestamp
--   - Media messages → message_type + media_url
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.messages CASCADE;
CREATE TABLE public.messages (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    match_id uuid NOT NULL,
    sender_id uuid NOT NULL,
    
    message_type text DEFAULT 'text', -- 'text', 'image', 'voice', 'gif'
    content text,
    media_url text,
    
    -- Status
    is_deleted boolean DEFAULT false,
    deleted_at timestamp with time zone,
    
    -- Read Receipt
    is_read boolean DEFAULT false,
    read_at timestamp with time zone,
    
    -- Delivery
    is_delivered boolean DEFAULT false,
    delivered_at timestamp with time zone,
    
    created_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT messages_match_fkey FOREIGN KEY (match_id) REFERENCES public.matches(id) ON DELETE CASCADE,
    CONSTRAINT messages_sender_fkey FOREIGN KEY (sender_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT valid_message_type CHECK (message_type IN ('text', 'image', 'voice', 'gif')),
    CONSTRAINT content_or_media CHECK (content IS NOT NULL OR media_url IS NOT NULL)
);

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Users can only see messages from matches they're part of
DROP POLICY IF EXISTS "Users view match messages" ON public.messages;
CREATE POLICY "Users view match messages" ON public.messages 
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.matches m 
            WHERE m.id = match_id 
            AND (m.user1_id = auth.uid() OR m.user2_id = auth.uid())
        )
    );

CREATE POLICY "Users send messages" ON public.messages 
    FOR INSERT WITH CHECK (
        sender_id = auth.uid() AND
        EXISTS (
            SELECT 1 FROM public.matches m 
            WHERE m.id = match_id 
            AND m.status = 'active'
            AND (m.user1_id = auth.uid() OR m.user2_id = auth.uid())
        )
    );

CREATE INDEX IF NOT EXISTS idx_messages_match ON public.messages(match_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_sender ON public.messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_unread ON public.messages(match_id, is_read) WHERE is_read = false;

-- =====================================================================================
-- SECTION 5: BLIND DATE (AI-POWERED MATCHING)
-- =====================================================================================

-- -------------------------------------------------------------------------
-- 5.1 BLIND DATE REQUESTS
-- -------------------------------------------------------------------------
-- Purpose: User indicates interest in a blind date.
-- Edge Cases:
--   - Only verified users can request
--   - User already has pending/active blind date → error
--   - User cancels request → status = 'cancelled'
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.blind_date_requests CASCADE;
CREATE TABLE public.blind_date_requests (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    user_id uuid NOT NULL UNIQUE, -- One active request per user
    
    status text DEFAULT 'pending', -- 'pending', 'matched', 'cancelled', 'expired'
    
    -- Preferences for this blind date
    preferred_gender text,
    preferred_age_min integer DEFAULT 18,
    preferred_age_max integer DEFAULT 50,
    max_distance_km integer DEFAULT 25,
    
    -- Availability
    preferred_date date,
    preferred_time_slot text, -- 'morning', 'afternoon', 'evening'
    
    -- Location for meetup
    user_latitude decimal(10, 8),
    user_longitude decimal(11, 8),
    user_city text,
    
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    expires_at timestamp with time zone DEFAULT (now() + interval '7 days'),
    
    CONSTRAINT bdr_user_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT valid_bdr_status CHECK (status IN ('pending', 'matched', 'cancelled', 'expired'))
);

ALTER TABLE public.blind_date_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own requests" ON public.blind_date_requests 
    FOR ALL USING (user_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_bdr_status ON public.blind_date_requests(status);
CREATE INDEX IF NOT EXISTS idx_bdr_location ON public.blind_date_requests(user_latitude, user_longitude);

-- -------------------------------------------------------------------------
-- 5.2 BLIND DATE MATCHES
-- -------------------------------------------------------------------------
-- Purpose: AI-matched pairs for blind dates.
-- Edge Cases:
--   - One user cancels → status = 'cancelled_by_user1' or 'cancelled_by_user2'
--   - No-show → status = 'no_show_user1', 'no_show_user2', 'no_show_both'
--   - Successful date → status = 'completed'
--   - Users can only see limited info (name, gender) until profile reveal
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.blind_date_matches CASCADE;
CREATE TABLE public.blind_date_matches (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    request1_id uuid NOT NULL,
    request2_id uuid NOT NULL,
    user1_id uuid NOT NULL,
    user2_id uuid NOT NULL,
    
    status text DEFAULT 'scheduled', 
    -- 'scheduled', 'confirmed_by_user1', 'confirmed_by_user2', 'both_confirmed',
    -- 'cancelled_by_user1', 'cancelled_by_user2', 
    -- 'no_show_user1', 'no_show_user2', 'no_show_both',
    -- 'completed', 'reported'
    
    -- AI Matching Data
    ai_compatibility_score decimal(5, 2),
    ai_match_reasons text[], -- Array of reasons
    ai_generated_at timestamp with time zone,
    
    -- Date Details
    scheduled_date date NOT NULL,
    scheduled_time time NOT NULL,
    
    -- Location (Midpoint or suggested venue)
    venue_name text,
    venue_address text,
    venue_latitude decimal(10, 8),
    venue_longitude decimal(11, 8),
    venue_type text, -- 'cafe', 'restaurant', 'park', etc.
    
    -- User Confirmations
    user1_confirmed boolean DEFAULT false,
    user1_confirmed_at timestamp with time zone,
    user2_confirmed boolean DEFAULT false,
    user2_confirmed_at timestamp with time zone,
    
    -- Profile Reveal (After date)
    profiles_revealed boolean DEFAULT false,
    revealed_at timestamp with time zone,
    
    -- Cancellation Tracking
    cancelled_by uuid,
    cancellation_reason text,
    cancelled_at timestamp with time zone,
    
    -- No-Show Tracking
    user1_checked_in boolean DEFAULT false,
    user1_checkin_at timestamp with time zone,
    user2_checked_in boolean DEFAULT false,
    user2_checkin_at timestamp with time zone,
    
    -- Feedback
    user1_rating integer, -- 1-5 stars
    user1_feedback text,
    user2_rating integer,
    user2_feedback text,
    
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT bdm_request1_fkey FOREIGN KEY (request1_id) REFERENCES public.blind_date_requests(id),
    CONSTRAINT bdm_request2_fkey FOREIGN KEY (request2_id) REFERENCES public.blind_date_requests(id),
    CONSTRAINT bdm_user1_fkey FOREIGN KEY (user1_id) REFERENCES public.users(id),
    CONSTRAINT bdm_user2_fkey FOREIGN KEY (user2_id) REFERENCES public.users(id)
);

ALTER TABLE public.blind_date_matches ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own blind dates" ON public.blind_date_matches 
    FOR SELECT USING (user1_id = auth.uid() OR user2_id = auth.uid());
CREATE POLICY "Users update own blind dates" ON public.blind_date_matches 
    FOR UPDATE USING (user1_id = auth.uid() OR user2_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_bdm_users ON public.blind_date_matches(user1_id, user2_id);
CREATE INDEX IF NOT EXISTS idx_bdm_scheduled ON public.blind_date_matches(scheduled_date, status);

-- -------------------------------------------------------------------------
-- 5.3 AI MATCHING REPORTS
-- -------------------------------------------------------------------------
-- Purpose: Store AI analysis and reasoning for each potential match.
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.ai_matching_reports CASCADE;
CREATE TABLE public.ai_matching_reports (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    blind_date_match_id uuid NOT NULL,
    
    user1_profile_summary jsonb, -- AI-analyzed summary
    user2_profile_summary jsonb,
    
    compatibility_breakdown jsonb, -- Detailed scoring
    -- Example: {"interests": 0.8, "location": 0.9, "age": 0.95, "personality": 0.7}
    
    overall_score decimal(5, 2),
    match_prediction text, -- 'likely', 'possible', 'uncertain'
    
    suggested_topics text[], -- Ice breakers
    warnings text[], -- Any concerns AI noticed
    
    generated_at timestamp with time zone DEFAULT now(),
    model_version text, -- AI model version used
    
    CONSTRAINT amr_bdm_fkey FOREIGN KEY (blind_date_match_id) REFERENCES public.blind_date_matches(id) ON DELETE CASCADE
);

ALTER TABLE public.ai_matching_reports ENABLE ROW LEVEL SECURITY;
-- Only show after profiles are revealed
CREATE POLICY "Users view own reports after reveal" ON public.ai_matching_reports 
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.blind_date_matches bdm
            WHERE bdm.id = blind_date_match_id
            AND bdm.profiles_revealed = true
            AND (bdm.user1_id = auth.uid() OR bdm.user2_id = auth.uid())
        )
    );

-- =====================================================================================
-- SECTION 6: SAFETY & MODERATION
-- =====================================================================================

-- -------------------------------------------------------------------------
-- 6.1 USER REPORTS
-- -------------------------------------------------------------------------
-- Purpose: Users can report others for safety issues.
-- Edge Cases:
--   - Self-report → blocked by constraint
--   - Duplicate report → update existing
--   - Action taken → resolved_by, resolution filled
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.user_reports CASCADE;
CREATE TABLE public.user_reports (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    reporter_id uuid NOT NULL,
    reported_id uuid NOT NULL,
    
    report_type text NOT NULL, 
    -- 'fake_profile', 'harassment', 'inappropriate_content', 'scam', 'no_show', 'other'
    
    description text,
    evidence_urls text[], -- Screenshots, etc.
    
    -- Context
    related_match_id uuid,
    related_blind_date_id uuid,
    related_message_id uuid,
    
    -- Resolution
    status text DEFAULT 'pending', -- 'pending', 'reviewing', 'resolved', 'dismissed'
    priority text DEFAULT 'normal', -- 'low', 'normal', 'high', 'urgent'
    
    reviewed_by uuid, -- Admin user ID
    reviewed_at timestamp with time zone,
    resolution text,
    action_taken text, -- 'warning', 'temp_ban', 'perm_ban', 'none'
    
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT reports_reporter_fkey FOREIGN KEY (reporter_id) REFERENCES public.users(id),
    CONSTRAINT reports_reported_fkey FOREIGN KEY (reported_id) REFERENCES public.users(id),
    CONSTRAINT no_self_report CHECK (reporter_id != reported_id),
    CONSTRAINT valid_report_type CHECK (report_type IN (
        'fake_profile', 'harassment', 'inappropriate_content', 'scam', 'no_show', 'other'
    )),
    CONSTRAINT valid_report_status CHECK (status IN ('pending', 'reviewing', 'resolved', 'dismissed'))
);

ALTER TABLE public.user_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users create reports" ON public.user_reports 
    FOR INSERT WITH CHECK (reporter_id = auth.uid());
CREATE POLICY "Users view own reports" ON public.user_reports 
    FOR SELECT USING (reporter_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_reports_status ON public.user_reports(status, priority);
CREATE INDEX IF NOT EXISTS idx_reports_reported ON public.user_reports(reported_id);

-- -------------------------------------------------------------------------
-- 6.2 USER BLOCKS
-- -------------------------------------------------------------------------
-- Purpose: Users can block others (hides from feed, prevents messaging).
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.user_blocks CASCADE;
CREATE TABLE public.user_blocks (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    blocker_id uuid NOT NULL,
    blocked_id uuid NOT NULL,
    
    reason text,
    created_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT blocks_blocker_fkey FOREIGN KEY (blocker_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT blocks_blocked_fkey FOREIGN KEY (blocked_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT no_self_block CHECK (blocker_id != blocked_id),
    CONSTRAINT unique_block UNIQUE (blocker_id, blocked_id)
);

ALTER TABLE public.user_blocks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own blocks" ON public.user_blocks 
    FOR ALL USING (blocker_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_blocks_blocker ON public.user_blocks(blocker_id);
CREATE INDEX IF NOT EXISTS idx_blocks_blocked ON public.user_blocks(blocked_id);

-- =====================================================================================
-- SECTION 7: NOTIFICATIONS
-- =====================================================================================

-- -------------------------------------------------------------------------
-- 7.1 NOTIFICATIONS
-- -------------------------------------------------------------------------
-- Purpose: In-app and push notifications.
-- Types: new_match, new_message, blind_date_scheduled, blind_date_reminder,
--        blind_date_cancelled, profile_liked, superlike_received, etc.
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.notifications CASCADE;
CREATE TABLE public.notifications (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    user_id uuid NOT NULL,
    
    type text NOT NULL,
    title text NOT NULL,
    body text,
    
    -- Related entities
    related_user_id uuid,
    related_match_id uuid,
    related_blind_date_id uuid,
    related_message_id uuid,
    
    -- Action
    action_url text, -- Deep link
    
    -- Status
    is_read boolean DEFAULT false,
    read_at timestamp with time zone,
    
    -- Push notification tracking
    is_pushed boolean DEFAULT false,
    pushed_at timestamp with time zone,
    push_status text, -- 'sent', 'delivered', 'failed'
    
    created_at timestamp with time zone DEFAULT now(),
    expires_at timestamp with time zone,
    
    CONSTRAINT notif_user_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own notifications" ON public.notifications 
    FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users update own notifications" ON public.notifications 
    FOR UPDATE USING (user_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_notif_user ON public.notifications(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notif_unread ON public.notifications(user_id, is_read) WHERE is_read = false;

-- =====================================================================================
-- SECTION 8: ANALYTICS & AUDIT
-- =====================================================================================

-- -------------------------------------------------------------------------
-- 8.1 ACTIVITY LOG (Audit Trail)
-- -------------------------------------------------------------------------
-- Purpose: Track important user actions for debugging and analytics.
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.activity_log CASCADE;
CREATE TABLE public.activity_log (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    user_id uuid,
    
    action text NOT NULL,
    -- 'signup', 'login', 'profile_update', 'swipe', 'match', 'message_sent',
    -- 'blind_date_request', 'blind_date_cancel', 'blind_date_checkin', 'report', 'block'
    
    details jsonb, -- Action-specific data
    
    ip_address inet,
    user_agent text,
    
    created_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT activity_user_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE SET NULL
);

ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;
-- Only service role can read audit logs
CREATE POLICY "Service Role Only Audit" ON public.activity_log 
    FOR ALL USING (false);

CREATE INDEX IF NOT EXISTS idx_activity_user ON public.activity_log(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_action ON public.activity_log(action, created_at DESC);

-- =====================================================================================
-- SECTION 9: FUNCTIONS & TRIGGERS
-- =====================================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to all relevant tables
DO $$
DECLARE
    t text;
BEGIN
    FOR t IN 
        SELECT table_name 
        FROM information_schema.columns 
        WHERE column_name = 'updated_at' 
        AND table_schema = 'public'
    LOOP
        EXECUTE format('
            DROP TRIGGER IF EXISTS update_%I_updated_at ON public.%I;
            CREATE TRIGGER update_%I_updated_at
                BEFORE UPDATE ON public.%I
                FOR EACH ROW
                EXECUTE FUNCTION update_updated_at_column();
        ', t, t, t, t);
    END LOOP;
END;
$$;

-- Function to check if users are matched (helper)
CREATE OR REPLACE FUNCTION are_users_matched(uid1 uuid, uid2 uuid)
RETURNS boolean AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.matches
        WHERE status = 'active'
        AND ((user1_id = LEAST(uid1, uid2) AND user2_id = GREATEST(uid1, uid2)))
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to calculate distance between two coordinates (km)
CREATE OR REPLACE FUNCTION calculate_distance_km(lat1 decimal, lon1 decimal, lat2 decimal, lon2 decimal)
RETURNS decimal AS $$
DECLARE
    R decimal := 6371; -- Earth's radius in km
    dLat decimal;
    dLon decimal;
    a decimal;
    c decimal;
BEGIN
    dLat := radians(lat2 - lat1);
    dLon := radians(lon2 - lon1);
    a := sin(dLat/2) * sin(dLat/2) + cos(radians(lat1)) * cos(radians(lat2)) * sin(dLon/2) * sin(dLon/2);
    c := 2 * asin(sqrt(a));
    RETURN R * c;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- =====================================================================================
-- END OF SCHEMA
-- =====================================================================================

-- Summary of Tables:
-- 1. phone_verifications - OTP handling
-- 2. users - Core user identity
-- 3. profiles - Public dating profile
-- 4. user_photos - Profile pictures
-- 5. swipes - Like/dislike actions
-- 6. matches - Mutual likes
-- 7. messages - Chat messages
-- 8. blind_date_requests - Blind date opt-in
-- 9. blind_date_matches - AI-matched pairs
-- 10. ai_matching_reports - AI analysis
-- 11. user_reports - Safety reports
-- 12. user_blocks - Block list
-- 13. notifications - In-app notifications
-- 14. activity_log - Audit trail

COMMENT ON SCHEMA public IS 'Dating App Production Schema v2.0 - Includes Auth, Profiles, Matching, Messaging, Blind Dates, and Safety features';
-- =====================================================================================
-- SECTION 10: AI PROFILE REVIEWS
-- =====================================================================================

-- -------------------------------------------------------------------------
-- 10.1 USER AI REVIEWS
-- -------------------------------------------------------------------------
-- Purpose: Store AI-generated critiques and improvements for user profiles.
-- -------------------------------------------------------------------------
DROP TABLE IF EXISTS public.user_ai_reviews CASCADE;
CREATE TABLE public.user_ai_reviews (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    user_id uuid NOT NULL,
    
    review_content jsonb, -- Structured feedback (strengths, weaknesses, tips)
    profile_score integer, -- 0-100
    
    created_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT uar_user_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE
);

ALTER TABLE public.user_ai_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own reviews" ON public.user_ai_reviews 
    FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users delete own reviews" ON public.user_ai_reviews 
    FOR DELETE USING (user_id = auth.uid());
-- Only backend inserts reviews
