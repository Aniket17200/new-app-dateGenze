import { useState, useEffect, useCallback } from 'react';
import { useAuth, apiCall } from '../context/AuthContext';

export interface AIReview {
    score: number;
    summary: string;
    strengths: string[];
    weaknesses: string[];
    tips: string[];
}

export const useAIReview = () => {
    const { getUserId } = useAuth();
    const [review, setReview] = useState<AIReview | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchReview = useCallback(async () => {
        const userId = getUserId();
        if (!userId) return;

        try {
            const response = await apiCall(`/user/ai-review?user_id=${userId}`, { method: 'GET' });
            if (response.ok) {
                const data = await response.json();
                if (data.reviews && data.reviews.length > 0) {
                    // Sort descending by created_at since backend returns all
                    const sorted = data.reviews.sort((a: any, b: any) =>
                        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                    );
                    setReview(sorted[0].review_content);
                }
            }
        } catch (err) {
            console.error("Failed to fetch review", err);
        }
    }, [getUserId]);

    const generateReview = async () => {
        const userId = getUserId();
        if (!userId) return;

        setIsLoading(true);
        setError(null);
        try {
            const response = await apiCall('/user/ai-review/generate', {
                method: 'POST',
                body: JSON.stringify({ user_id: userId })
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to generate review');
            }

            const data = await response.json();
            setReview(data.review);
        } catch (err: any) {
            console.error("Generate review error:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchReview();
    }, [fetchReview]);

    return {
        review,
        isLoading,
        error,
        generateReview
    };
};
