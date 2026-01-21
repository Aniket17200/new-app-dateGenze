import { useState, useEffect, useCallback } from 'react';
import { useAuth, apiCall } from '../context/AuthContext';

export type FilterType = 'all' | 'unread' | 'online' | 'nearby';

export interface MatchProfile {
    id: string;
    matchId: string;
    name: string;
    age: number;
    city: string;
    image: string;
    status: 'new' | 'online' | 'superlike' | 'active' | 'reconnect';
    timeStatus: string;
    distance?: string;
    isVerified: boolean;
    hasUnread: boolean;
    tags?: string[];
}

export const useMatchFilter = () => {
    const { getUserId } = useAuth();
    const [matches, setMatches] = useState<MatchProfile[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeFilter, setActiveFilter] = useState<FilterType>('all');
    const [searchQuery, setSearchQuery] = useState('');

    // Fetch matches from API
    const fetchMatches = useCallback(async () => {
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
                search: searchQuery,
                unread: String(activeFilter === 'unread'),
                online: String(activeFilter === 'online'),
                nearby: String(activeFilter === 'nearby')
            });

            const response = await apiCall(`/matches?${queryParams.toString()}`, {
                method: 'GET'
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to fetch matches');
            }

            const data = await response.json();
            console.log("[Matches] Loaded:", data.matches?.length || 0);

            // Transform API response to MatchProfile format
            const transformedMatches: MatchProfile[] = (data.matches || []).map((match: any) => ({
                id: match.user_id,
                matchId: match.match_id,
                name: match.name,
                age: match.age || 25,
                city: match.city || '',
                image: match.imageUrl || '',
                status: match.isOnline ? 'online' : (new Date(match.matched_at).getTime() > Date.now() - 86400000 ? 'new' : 'active'),
                timeStatus: formatTimeAgo(match.matched_at),
                isVerified: false,
                hasUnread: false, // TODO: Track unread from conversations
                tags: match.tags || []
            }));

            setMatches(transformedMatches);
            setError(null);
        } catch (err: any) {
            console.error("[Matches] Error:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [getUserId, activeFilter, searchQuery]);

    useEffect(() => {
        // Debounce search
        const timer = setTimeout(() => {
            fetchMatches();
        }, 300);
        return () => clearTimeout(timer);
    }, [fetchMatches]); // activeFilter and searchQuery are deps of fetchMatches

    // Handle unmatch
    const handleUnmatch = useCallback(async (matchId: string) => {
        const userId = getUserId();
        if (!userId) return;

        try {
            const response = await apiCall('/unmatch', {
                method: 'POST',
                body: JSON.stringify({
                    match_id: matchId,
                    user_id: userId,
                    reason: 'User initiated unmatch'
                })
            });

            if (response.ok) {
                // Remove from local state
                setMatches(prev => prev.filter(m => m.matchId !== matchId));
            }
        } catch (err) {
            console.error("[Unmatch] Error:", err);
        }
    }, [getUserId]);

    return {
        matches, // Return matches directly as they are now filtered from backend
        allMatches: matches,
        isLoading,
        error,
        activeFilter,
        setActiveFilter,
        searchQuery,
        setSearchQuery,
        totalNew: matches.filter(m => m.status === 'new').length,
        handleUnmatch,
        refreshMatches: fetchMatches
    };
};

// Helper: Format time ago
function formatTimeAgo(dateString: string): string {
    if (!dateString) return 'Just now';

    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays}d ago`;
}
