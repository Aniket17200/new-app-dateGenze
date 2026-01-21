-- =========================================================================
-- DUMMY DATA FOR TESTING DATING APP
-- =========================================================================
-- This script creates test users, profiles, photos, swipes, matches,
-- messages, blind dates, and other test data.
-- 
-- NOTE: Run this AFTER the main schema.sql has been executed.
-- =========================================================================

-- =========================================================================
-- 1. TEST USERS (10 users for testing)
-- =========================================================================
-- Password for all test users: "Test@123" (hashed would be stored by auth system)
-- These users simulate real app users

-- =========================================================================
-- 0. SEED AUTH USERS (Required for foreign key constraints)
-- =========================================================================
-- We must insert into auth.users first because public.users references it.
-- NOTE: This requires superuser/service_role privileges.

-- Ensure pgcrypto is available for password hashing
CREATE EXTENSION IF NOT EXISTS pgcrypto;

INSERT INTO auth.users (id, aud, role, email, encrypted_password, email_confirmed_at, recovery_sent_at, last_sign_in_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
VALUES
    ('11111111-1111-1111-1111-111111111111', 'authenticated', 'authenticated', 'testuser@spark.app', crypt('Test@123', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider":"email","providers":["email"]}', '{}', NOW(), NOW()),
    ('22222222-2222-2222-2222-222222222222', 'authenticated', 'authenticated', 'emma.wilson@test.com', crypt('Test@123', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider":"email","providers":["email"]}', '{}', NOW(), NOW()),
    ('33333333-3333-3333-3333-333333333333', 'authenticated', 'authenticated', 'james.smith@test.com', crypt('Test@123', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider":"email","providers":["email"]}', '{}', NOW(), NOW()),
    ('44444444-4444-4444-4444-444444444444', 'authenticated', 'authenticated', 'sophia.chen@test.com', crypt('Test@123', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider":"email","providers":["email"]}', '{}', NOW(), NOW()),
    ('55555555-5555-5555-5555-555555555555', 'authenticated', 'authenticated', 'michael.kumar@test.com', crypt('Test@123', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider":"email","providers":["email"]}', '{}', NOW(), NOW()),
    ('66666666-6666-6666-6666-666666666666', 'authenticated', 'authenticated', 'olivia.patel@test.com', crypt('Test@123', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider":"email","providers":["email"]}', '{}', NOW(), NOW()),
    ('77777777-7777-7777-7777-777777777777', 'authenticated', 'authenticated', 'david.johnson@test.com', crypt('Test@123', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider":"email","providers":["email"]}', '{}', NOW(), NOW()),
    ('88888888-8888-8888-8888-888888888888', 'authenticated', 'authenticated', 'ava.sharma@test.com', crypt('Test@123', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider":"email","providers":["email"]}', '{}', NOW(), NOW()),
    ('99999999-9999-9999-9999-999999999999', 'authenticated', 'authenticated', 'liam.brown@test.com', crypt('Test@123', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider":"email","providers":["email"]}', '{}', NOW(), NOW()),
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'authenticated', 'authenticated', 'isabella.garcia@test.com', crypt('Test@123', gen_salt('bf')), NOW(), NOW(), NOW(), '{"provider":"email","providers":["email"]}', '{}', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.users (id, email, phone_number, is_email_verified, is_phone_verified, is_profile_complete, created_at)
VALUES 
    -- Main test user (use this ID to login)
    ('11111111-1111-1111-1111-111111111111', 'testuser@spark.app', '+919876543210', true, true, true, NOW() - INTERVAL '30 days'),
    
    -- Other users to populate feed and matches
    ('22222222-2222-2222-2222-222222222222', 'emma.wilson@test.com', '+919876543211', true, true, true, NOW() - INTERVAL '25 days'),
    ('33333333-3333-3333-3333-333333333333', 'james.smith@test.com', '+919876543212', true, true, true, NOW() - INTERVAL '20 days'),
    ('44444444-4444-4444-4444-444444444444', 'sophia.chen@test.com', '+919876543213', true, true, true, NOW() - INTERVAL '15 days'),
    ('55555555-5555-5555-5555-555555555555', 'michael.kumar@test.com', '+919876543214', true, true, true, NOW() - INTERVAL '10 days'),
    ('66666666-6666-6666-6666-666666666666', 'olivia.patel@test.com', '+919876543215', true, true, true, NOW() - INTERVAL '8 days'),
    ('77777777-7777-7777-7777-777777777777', 'david.johnson@test.com', '+919876543216', true, true, true, NOW() - INTERVAL '5 days'),
    ('88888888-8888-8888-8888-888888888888', 'ava.sharma@test.com', '+919876543217', true, true, true, NOW() - INTERVAL '3 days'),
    ('99999999-9999-9999-9999-999999999999', 'liam.brown@test.com', '+919876543218', true, true, true, NOW() - INTERVAL '2 days'),
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'isabella.garcia@test.com', '+919876543219', true, true, true, NOW() - INTERVAL '1 day')
ON CONFLICT (id) DO NOTHING;

-- =========================================================================
-- 2. TEST PROFILES (Detailed profiles for each user)
-- =========================================================================

INSERT INTO public.profiles (id, full_name, display_name, date_of_birth, gender, bio, city, country, latitude, longitude, interests, is_visible, is_verified_profile, created_at)
VALUES
    -- Main test user profile
    ('11111111-1111-1111-1111-111111111111', 
     'Alex Test User', 'Alex', 
     '1995-06-15', 'male',
     'Software developer who loves hiking, coding, and good coffee. Looking for meaningful connections.',
     'Mumbai', 'India', 19.0760, 72.8777,
     ARRAY['hiking', 'coding', 'coffee', 'photography', 'travel'],
     true, true, NOW() - INTERVAL '30 days'),
    
    -- Emma Wilson - Female, 26
    ('22222222-2222-2222-2222-222222222222',
     'Emma Wilson', 'Emma',
     '1998-03-22', 'female',
     'Creative designer with a passion for art and music. Love exploring new cafes and weekend getaways.',
     'Mumbai', 'India', 19.0821, 72.8416,
     ARRAY['art', 'music', 'travel', 'photography', 'yoga'],
     true, true, NOW() - INTERVAL '25 days'),
    
    -- James Smith - Male, 28
    ('33333333-3333-3333-3333-333333333333',
     'James Smith', 'James',
     '1996-09-10', 'male',
     'Fitness enthusiast and foodie. Always up for trying new restaurants or hitting the gym.',
     'Delhi', 'India', 28.6139, 77.2090,
     ARRAY['fitness', 'food', 'movies', 'sports', 'travel'],
     true, true, NOW() - INTERVAL '20 days'),
    
    -- Sophia Chen - Female, 25
    ('44444444-4444-4444-4444-444444444444',
     'Sophia Chen', 'Sophia',
     '1999-12-05', 'female',
     'Book lover and aspiring writer. Looking for someone to discuss literature over chai.',
     'Bangalore', 'India', 12.9716, 77.5946,
     ARRAY['reading', 'writing', 'coffee', 'movies', 'nature'],
     true, true, NOW() - INTERVAL '15 days'),
    
    -- Michael Kumar - Male, 30
    ('55555555-5555-5555-5555-555555555555',
     'Michael Kumar', 'Mike',
     '1994-07-18', 'male',
     'Entrepreneur and tech geek. Love discussing startups, innovation, and future tech.',
     'Mumbai', 'India', 19.0596, 72.8295,
     ARRAY['technology', 'startups', 'gaming', 'travel', 'music'],
     true, false, NOW() - INTERVAL '10 days'),
    
    -- Olivia Patel - Female, 27
    ('66666666-6666-6666-6666-666666666666',
     'Olivia Patel', 'Olivia',
     '1997-04-30', 'female',
     'Dance instructor and fitness enthusiast. Looking for someone with great energy!',
     'Mumbai', 'India', 19.1136, 72.8697,
     ARRAY['dance', 'fitness', 'music', 'travel', 'cooking'],
     true, true, NOW() - INTERVAL '8 days'),
    
    -- David Johnson - Male, 31
    ('77777777-7777-7777-7777-777777777777',
     'David Johnson', 'David',
     '1993-11-25', 'male',
     'Marketing professional who loves photography and adventure sports.',
     'Pune', 'India', 18.5204, 73.8567,
     ARRAY['photography', 'adventure', 'marketing', 'hiking', 'travel'],
     true, true, NOW() - INTERVAL '5 days'),
    
    -- Ava Sharma - Female, 24
    ('88888888-8888-8888-8888-888888888888',
     'Ava Sharma', 'Ava',
     '2000-08-12', 'female',
     'Medical student with a passion for helping others. Love long walks and deep conversations.',
     'Mumbai', 'India', 19.0283, 72.8551,
     ARRAY['medicine', 'volunteer', 'nature', 'reading', 'yoga'],
     true, false, NOW() - INTERVAL '3 days'),
    
    -- Liam Brown - Male, 29
    ('99999999-9999-9999-9999-999999999999',
     'Liam Brown', 'Liam',
     '1995-02-28', 'male',
     'Chef and food blogger. Let me cook you the best meal of your life!',
     'Mumbai', 'India', 19.0469, 72.8715,
     ARRAY['cooking', 'food', 'travel', 'photography', 'music'],
     true, true, NOW() - INTERVAL '2 days'),
    
    -- Isabella Garcia - Female, 26
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
     'Isabella Garcia', 'Bella',
     '1998-06-08', 'female',
     'Interior designer who loves aesthetics. Looking for someone creative and fun!',
     'Mumbai', 'India', 19.0178, 72.8478,
     ARRAY['design', 'art', 'travel', 'fashion', 'photography'],
     true, true, NOW() - INTERVAL '1 day')
ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    display_name = EXCLUDED.display_name,
    bio = EXCLUDED.bio,
    city = EXCLUDED.city,
    interests = EXCLUDED.interests;

-- =========================================================================
-- 3. USER PHOTOS (Profile pictures for each user)
-- =========================================================================
-- Using placeholder images from randomuser.me

INSERT INTO public.user_photos (id, user_id, photo_url, is_main, display_order, status, created_at)
VALUES
    -- Main test user photos
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'https://randomuser.me/api/portraits/men/1.jpg', true, 0, 'approved', NOW()),
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'https://randomuser.me/api/portraits/men/2.jpg', false, 1, 'approved', NOW()),
    
    -- Emma
    (gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 'https://randomuser.me/api/portraits/women/1.jpg', true, 0, 'approved', NOW()),
    (gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 'https://randomuser.me/api/portraits/women/2.jpg', false, 1, 'approved', NOW()),
    
    -- James
    (gen_random_uuid(), '33333333-3333-3333-3333-333333333333', 'https://randomuser.me/api/portraits/men/3.jpg', true, 0, 'approved', NOW()),
    
    -- Sophia
    (gen_random_uuid(), '44444444-4444-4444-4444-444444444444', 'https://randomuser.me/api/portraits/women/3.jpg', true, 0, 'approved', NOW()),
    (gen_random_uuid(), '44444444-4444-4444-4444-444444444444', 'https://randomuser.me/api/portraits/women/4.jpg', false, 1, 'approved', NOW()),
    
    -- Michael
    (gen_random_uuid(), '55555555-5555-5555-5555-555555555555', 'https://randomuser.me/api/portraits/men/4.jpg', true, 0, 'approved', NOW()),
    
    -- Olivia
    (gen_random_uuid(), '66666666-6666-6666-6666-666666666666', 'https://randomuser.me/api/portraits/women/5.jpg', true, 0, 'approved', NOW()),
    (gen_random_uuid(), '66666666-6666-6666-6666-666666666666', 'https://randomuser.me/api/portraits/women/6.jpg', false, 1, 'approved', NOW()),
    
    -- David
    (gen_random_uuid(), '77777777-7777-7777-7777-777777777777', 'https://randomuser.me/api/portraits/men/5.jpg', true, 0, 'approved', NOW()),
    
    -- Ava
    (gen_random_uuid(), '88888888-8888-8888-8888-888888888888', 'https://randomuser.me/api/portraits/women/7.jpg', true, 0, 'approved', NOW()),
    
    -- Liam
    (gen_random_uuid(), '99999999-9999-9999-9999-999999999999', 'https://randomuser.me/api/portraits/men/6.jpg', true, 0, 'approved', NOW()),
    
    -- Isabella
    (gen_random_uuid(), 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'https://randomuser.me/api/portraits/women/8.jpg', true, 0, 'approved', NOW()),
    (gen_random_uuid(), 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'https://randomuser.me/api/portraits/women/9.jpg', false, 1, 'approved', NOW())
ON CONFLICT DO NOTHING;

-- =========================================================================
-- 4. SWIPES (Test swipe data to create potential matches)
-- =========================================================================

INSERT INTO public.swipes (id, swiper_id, swiped_id, action, is_active, created_at)
VALUES
    -- Main user liked Emma, Sophia, Olivia, Ava, Isabella
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'like', true, NOW() - INTERVAL '5 days'),
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', '44444444-4444-4444-4444-444444444444', 'like', true, NOW() - INTERVAL '4 days'),
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', '66666666-6666-6666-6666-666666666666', 'superlike', true, NOW() - INTERVAL '3 days'),
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', '88888888-8888-8888-8888-888888888888', 'like', true, NOW() - INTERVAL '2 days'),
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'like', true, NOW() - INTERVAL '1 day'),
    
    -- Emma liked main user back (MATCH!)
    (gen_random_uuid(), '22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'like', true, NOW() - INTERVAL '5 days'),
    
    -- Sophia liked main user back (MATCH!)
    (gen_random_uuid(), '44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'superlike', true, NOW() - INTERVAL '4 days'),
    
    -- Olivia liked main user back (MATCH!)
    (gen_random_uuid(), '66666666-6666-6666-6666-666666666666', '11111111-1111-1111-1111-111111111111', 'like', true, NOW() - INTERVAL '3 days'),
    
    -- Other random swipes to populate data
    (gen_random_uuid(), '33333333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222', 'like', true, NOW() - INTERVAL '6 days'),
    (gen_random_uuid(), '55555555-5555-5555-5555-555555555555', '44444444-4444-4444-4444-444444444444', 'like', true, NOW() - INTERVAL '7 days'),
    (gen_random_uuid(), '77777777-7777-7777-7777-777777777777', '66666666-6666-6666-6666-666666666666', 'superlike', true, NOW() - INTERVAL '2 days'),
    (gen_random_uuid(), '99999999-9999-9999-9999-999999999999', '88888888-8888-8888-8888-888888888888', 'like', true, NOW() - INTERVAL '1 day')
ON CONFLICT DO NOTHING;

-- =========================================================================
-- 5. MATCHES (Created from mutual likes)
-- =========================================================================

INSERT INTO public.matches (id, user1_id, user2_id, status, matched_at)
VALUES
    -- Match 1: Main user <-> Emma
    ('a0000000-0000-0000-0000-000000000001', 
     '11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222',
     'active', NOW() - INTERVAL '5 days'),
    
    -- Match 2: Main user <-> Sophia
    ('a0000000-0000-0000-0000-000000000002',
     '11111111-1111-1111-1111-111111111111', '44444444-4444-4444-4444-444444444444',
     'active', NOW() - INTERVAL '4 days'),
    
    -- Match 3: Main user <-> Olivia
    ('a0000000-0000-0000-0000-000000000003',
     '11111111-1111-1111-1111-111111111111', '66666666-6666-6666-6666-666666666666',
     'active', NOW() - INTERVAL '3 days')
ON CONFLICT (id) DO NOTHING;



-- =========================================================================
-- 7. MESSAGES (Sample chat messages)
-- =========================================================================

INSERT INTO public.messages (id, match_id, sender_id, content, message_type, is_read, created_at)
VALUES
    -- Chat with Emma (Match 1)
    (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 
     'Hey! I loved your profile. You seem really interesting!', 'text', true, NOW() - INTERVAL '5 days'),
    (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 
     'Thanks Emma! Your bio caught my attention too. What kind of art are you into?', 'text', true, NOW() - INTERVAL '5 days' + INTERVAL '10 minutes'),
    (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 
     'I love watercolors and digital art! Do you paint?', 'text', true, NOW() - INTERVAL '4 days'),
    (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 
     'Not really, but I enjoy photography. Maybe we could go on a photo walk sometime?', 'text', true, NOW() - INTERVAL '4 days' + INTERVAL '1 hour'),
    (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 
     'That sounds amazing! Let me know when you''re free 📸', 'text', false, NOW() - INTERVAL '1 hour'),
    
    -- Chat with Sophia (Match 2)
    (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 
     'Hi Sophia! Fellow book lover here. What are you reading currently?', 'text', true, NOW() - INTERVAL '4 days'),
    (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000002', '44444444-4444-4444-4444-444444444444', 
     'Hey! Currently reading "The Midnight Library". Have you read it?', 'text', true, NOW() - INTERVAL '4 days' + INTERVAL '30 minutes'),
    (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 
     'Yes! One of my favorites. Loved the concept of parallel lives.', 'text', true, NOW() - INTERVAL '3 days'),
    
    -- Chat with Olivia (Match 3)
    (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000003', '66666666-6666-6666-6666-666666666666', 
     'Hi! I noticed you super liked me 😊', 'text', true, NOW() - INTERVAL '3 days'),
    (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', 
     'Hello Olivia! Yes, your energy is contagious! What kind of dance do you teach?', 'text', false, NOW() - INTERVAL '2 days')
ON CONFLICT DO NOTHING;

-- =========================================================================
-- 8. BLIND DATE REQUESTS (Users requesting AI-matched dates)
-- =========================================================================

INSERT INTO public.blind_date_requests (id, user_id, status, preferred_date, preferred_time_slot, preferred_gender, preferred_age_min, preferred_age_max, preferences, created_at)
VALUES
    -- Main user's blind date request
    ('c0000000-0000-0000-0000-000000000001',
     '11111111-1111-1111-1111-111111111111',
     'matched',
     CURRENT_DATE + INTERVAL '3 days',
     'evening',
     'female', 22, 30,
     '{"vibes": ["☕ Casual Coffee", "🚶 Walk in Park"], "budget": "$$", "location_id": null}'::jsonb,
     NOW() - INTERVAL '2 days'),
    
    -- Ava's blind date request (matched with main user)
    ('c0000000-0000-0000-0000-000000000002',
     '88888888-8888-8888-8888-888888888888',
     'matched',
     CURRENT_DATE + INTERVAL '3 days',
     'evening',
     'male', 25, 35,
     '{"vibes": ["☕ Casual Coffee", "🎨 Art Gallery"], "budget": "$$", "location_id": null}'::jsonb,
     NOW() - INTERVAL '2 days')
ON CONFLICT (id) DO NOTHING;

-- =========================================================================
-- 9. BLIND DATE MATCHES (AI-matched pairs)
-- =========================================================================

INSERT INTO public.blind_date_matches (id, request1_id, request2_id, user1_id, user2_id, status, ai_compatibility_score, ai_match_reasons, scheduled_date, scheduled_time, venue_name, venue_address, venue_type, user1_confirmed, user2_confirmed, profiles_revealed, created_at)
VALUES
    -- Blind date between main user and Ava
    ('d0000000-0000-0000-0000-000000000001',
     'c0000000-0000-0000-0000-000000000001',
     'c0000000-0000-0000-0000-000000000002',
     '11111111-1111-1111-1111-111111111111',
     '88888888-8888-8888-8888-888888888888',
     'scheduled',
     87.5,
     ARRAY['Shared interest in nature', 'Both prefer casual settings', 'Compatible age range', 'Similar city location'],
     CURRENT_DATE + INTERVAL '3 days',
     '18:00:00',
     'The Coffee House',
     '123 Marine Drive, Mumbai 400001',
     'cafe',
     true,
     false,
     false,
     NOW() - INTERVAL '1 day')
ON CONFLICT (id) DO NOTHING;

-- =========================================================================
-- 10. NOTIFICATIONS (Sample notifications)
-- =========================================================================

INSERT INTO public.notifications (id, user_id, type, title, body, related_match_id, related_user_id, related_blind_date_id, is_read, created_at)
VALUES
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'new_match', 
     'You have a new match!', 'You and Emma matched! Start a conversation now.',
     'a0000000-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', NULL,
     false, NOW() - INTERVAL '5 days'),
     
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'new_match',
     'It''s a SuperLike match!', 'You and Sophia have super liked each other!',
     'a0000000-0000-0000-0000-000000000002', '44444444-4444-4444-4444-444444444444', NULL,
     true, NOW() - INTERVAL '4 days'),
     
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'new_message',
     'New message from Emma', 'That sounds amazing! Let me know when you''re free 📸',
     'a0000000-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', NULL,
     false, NOW() - INTERVAL '1 hour'),
     
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 'blind_date_scheduled',
     'Your blind date is confirmed!', 'You have a blind date scheduled at The Coffee House on ' || TO_CHAR(CURRENT_DATE + INTERVAL '3 days', 'Mon DD'),
     NULL, NULL, 'd0000000-0000-0000-0000-000000000001',
     false, NOW() - INTERVAL '1 day')
ON CONFLICT DO NOTHING;

-- =========================================================================
-- 11. USER SETTINGS (Default settings for test user)
-- =========================================================================

INSERT INTO public.user_notification_settings (id, user_id, push_settings, email_settings, created_at)
VALUES
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111',
     '{"newMatches": true, "messages": true, "blindDate": true, "superLikes": true}'::jsonb,
     '{"weekly": true, "promos": false}'::jsonb,
     NOW())
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.user_privacy_settings (id, user_id, is_incognito, activity_status, share_activity, personalized_ads, created_at)
VALUES
    (gen_random_uuid(), '11111111-1111-1111-1111-111111111111',
     false, 'matches', true, false, NOW())
ON CONFLICT (user_id) DO NOTHING;

-- =========================================================================
-- VERIFICATION: Count inserted records
-- =========================================================================

DO $$
BEGIN
    RAISE NOTICE '=== DUMMY DATA INSERTION COMPLETE ===';
    RAISE NOTICE 'Users: %', (SELECT COUNT(*) FROM public.users);
    RAISE NOTICE 'Profiles: %', (SELECT COUNT(*) FROM public.profiles);
    RAISE NOTICE 'Photos: %', (SELECT COUNT(*) FROM public.user_photos);
    RAISE NOTICE 'Swipes: %', (SELECT COUNT(*) FROM public.swipes);
    RAISE NOTICE 'Matches: %', (SELECT COUNT(*) FROM public.matches);
    RAISE NOTICE 'Messages: %', (SELECT COUNT(*) FROM public.messages);
    RAISE NOTICE 'Blind Date Requests: %', (SELECT COUNT(*) FROM public.blind_date_requests);
    RAISE NOTICE 'Blind Date Matches: %', (SELECT COUNT(*) FROM public.blind_date_matches);
    RAISE NOTICE 'Notifications: %', (SELECT COUNT(*) FROM public.notifications);
    RAISE NOTICE '=====================================';
    RAISE NOTICE 'Main Test User ID: 11111111-1111-1111-1111-111111111111';
    RAISE NOTICE 'This user has 3 matches and a scheduled blind date.';
END $$;
