import { useState, useCallback, useEffect } from 'react';
import { useAuth, apiCall } from '../context/AuthContext';

export interface UserProfile {
    id: string;
    name: string;
    age: number;
    gender: string;
    bio: string;
    city: string;
    distance: string;
    imageUrl: string;
    photos: string[];
    isVerified: boolean;
    isOnline: boolean;
    interests: string[];
}

export const useCardStack = () => {
    const { getUserId } = useAuth();
    const [profiles, setProfiles] = useState<UserProfile[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [matchNotification, setMatchNotification] = useState<string | null>(null);

    const [filters, setFilters] = useState({
        verified: false,
        nearMe: false,
        newUsers: false,
        interests: false,
    });

    const currentProfile = profiles[currentIndex];

    // Fetch profiles from API
    const fetchProfiles = useCallback(async () => {
        const userId = getUserId();
        if (!userId) {
            setError("Not authenticated");
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);
            const queryParams = new URLSearchParams({
                user_id: userId,
                verified: String(filters.verified),
                near_me: String(filters.nearMe),
                new_users: String(filters.newUsers),
                interests: String(filters.interests),
            });

            const response = await apiCall(`/feed?${queryParams.toString()}`, {
                method: 'GET'
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to fetch profiles');
            }

            const data = await response.json();
            console.log("[Feed] Loaded profiles:", data.profiles?.length || 0);

            setProfiles(data.profiles || []);
            setCurrentIndex(0);
            setError(null);
        } catch (err: any) {
            console.error("[Feed] Error:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [getUserId, filters]); // Re-fetch when filters change

    useEffect(() => {
        fetchProfiles();
    }, [fetchProfiles]);

    const toggleFilter = (key: keyof typeof filters) => {
        setFilters(prev => ({ ...prev, [key]: !prev[key] }));
    };

    // Handle swipe action
    const handleSwipe = useCallback(async (action: 'like' | 'dislike' | 'superlike') => {
        const userId = getUserId();
        if (!currentProfile || !userId) return;

        console.log(`[Swipe] ${action} on ${currentProfile.name}`);

        try {
            const response = await apiCall('/swipe', {
                method: 'POST',
                body: JSON.stringify({
                    swiper_id: userId,
                    swiped_id: currentProfile.id,
                    action: action
                })
            });

            if (!response.ok) {
                const data = await response.json();
                console.error("[Swipe] Error:", data.error);
            } else {
                const data = await response.json();

                // Check for match
                if (data.isMatch) {
                    setMatchNotification(`It's a match with ${currentProfile.name}!`);
                    setTimeout(() => setMatchNotification(null), 3000);
                }
            }
        } catch (err) {
            console.error("[Swipe] Network error:", err);
        }

        // Move to next card
        if (currentIndex < profiles.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            // No more profiles - could refresh or show message
            setCurrentIndex(profiles.length); // Will make currentProfile undefined
        }
    }, [currentIndex, profiles.length, currentProfile, getUserId]);

    // Refresh feed
    const refreshFeed = useCallback(() => {
        fetchProfiles();
    }, [fetchProfiles]);

    return {
        currentProfile,
        profiles,
        currentIndex,
        isLoading,
        error,
        matchNotification,
        filters,
        toggleFilter,
        handlePass: () => handleSwipe('dislike'),
        handleConnect: () => handleSwipe('like'),
        handleSuperLike: () => handleSwipe('superlike'),
        refreshFeed
    };
};
