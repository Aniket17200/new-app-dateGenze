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
