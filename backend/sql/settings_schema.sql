-- =====================================================================================
-- ADDITIONAL TABLES FOR SETTINGS FUNCTIONALITY
-- Run this after the main schema.sql
-- =====================================================================================

-- -------------------------------------------------------------------------
-- USER NOTIFICATION SETTINGS
-- -------------------------------------------------------------------------
-- Purpose: Store user notification preferences (push/email settings)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_notification_settings (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    user_id uuid NOT NULL UNIQUE,
    
    -- Push notification settings (JSONB for flexibility)
    push_settings jsonb DEFAULT '{"newMatches": true, "messages": true, "blindDate": true, "superLikes": false}',
    
    -- Email notification settings
    email_settings jsonb DEFAULT '{"weekly": false, "promos": true}',
    
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT uns_user_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE
);

ALTER TABLE public.user_notification_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own notification settings" ON public.user_notification_settings 
    FOR ALL USING (user_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_user_notification_settings_user ON public.user_notification_settings(user_id);

-- Apply updated_at trigger
DROP TRIGGER IF EXISTS update_user_notification_settings_updated_at ON public.user_notification_settings;
CREATE TRIGGER update_user_notification_settings_updated_at
    BEFORE UPDATE ON public.user_notification_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();


-- -------------------------------------------------------------------------
-- USER PRIVACY SETTINGS
-- -------------------------------------------------------------------------
-- Purpose: Store user privacy preferences beyond the is_visible flag in profiles
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_privacy_settings (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    
    user_id uuid NOT NULL UNIQUE,
    
    -- Incognito mode (browse without showing online status)
    is_incognito boolean DEFAULT false,
    
    -- Activity status visibility: 'everyone', 'matches', 'nobody'
    activity_status text DEFAULT 'matches',
    
    -- Data sharing preferences
    share_activity boolean DEFAULT true,
    personalized_ads boolean DEFAULT false,
    
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    
    CONSTRAINT ups_user_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT valid_activity_status CHECK (activity_status IN ('everyone', 'matches', 'nobody'))
);

ALTER TABLE public.user_privacy_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own privacy settings" ON public.user_privacy_settings 
    FOR ALL USING (user_id = auth.uid());

CREATE INDEX IF NOT EXISTS idx_user_privacy_settings_user ON public.user_privacy_settings(user_id);

-- Apply updated_at trigger
DROP TRIGGER IF EXISTS update_user_privacy_settings_updated_at ON public.user_privacy_settings;
CREATE TRIGGER update_user_privacy_settings_updated_at
    BEFORE UPDATE ON public.user_privacy_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();


-- -------------------------------------------------------------------------
-- ADD PREFERENCES COLUMN TO BLIND DATE REQUESTS (for vibes, budget, etc.)
-- -------------------------------------------------------------------------
-- This allows storing flexible preferences like vibes and budget
ALTER TABLE public.blind_date_requests
ADD COLUMN IF NOT EXISTS preferences jsonb DEFAULT '{}';

COMMENT ON COLUMN public.blind_date_requests.preferences IS 'Flexible preferences like vibes, budget, location_id stored as JSON';


-- =====================================================================================
-- END OF ADDITIONAL SETTINGS TABLES
-- =====================================================================================
