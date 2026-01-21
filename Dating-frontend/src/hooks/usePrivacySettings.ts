import { useState, useEffect, useCallback } from 'react';
import { useAuth, apiCall } from '../context/AuthContext';

export interface BlockedUser {
    id: string;
    name: string;
    avatar: string;
    blockedDate: string;
}

export interface Session {
    id: string;
    device: string;
    location: string;
    isActiveNow: boolean;
    lastActive: string;
    icon: string;
}

export const usePrivacySettings = () => {
    const { getUserId } = useAuth();

    const [visibility, setVisibility] = useState({
        isPublic: false,
        isIncognito: false,
        activityStatus: 'matches' // 'everyone', 'matches', 'nobody'
    });

    const [dataPermissions, setDataPermissions] = useState({
        shareActivity: true,
        personalizedAds: false
    });

    const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>([]);
    const [sessions, setSessions] = useState<Session[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    // Fetch privacy settings and blocked users from backend
    const fetchPrivacyData = useCallback(async () => {
        const userId = getUserId();
        if (!userId) {
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);

            // Fetch privacy settings
            const settingsResponse = await apiCall(`/user/privacy-settings?user_id=${userId}`, {
                method: 'GET'
            });

            if (settingsResponse.ok) {
                const data = await settingsResponse.json();
                if (data.settings) {
                    setVisibility({
                        isPublic: data.settings.is_visible ?? false,
                        isIncognito: data.settings.is_incognito ?? false,
                        activityStatus: data.settings.activity_status ?? 'matches'
                    });
                    setDataPermissions({
                        shareActivity: data.settings.share_activity ?? true,
                        personalizedAds: data.settings.personalized_ads ?? false
                    });
                }
            }

            // Fetch blocked users
            const blockedResponse = await apiCall(`/user/blocked?user_id=${userId}`, {
                method: 'GET'
            });

            if (blockedResponse.ok) {
                const blockedData = await blockedResponse.json();
                if (blockedData.blocked_users) {
                    setBlockedUsers(blockedData.blocked_users.map((u: any) => ({
                        id: u.blocked_id,
                        name: u.blocked_name || 'User',
                        avatar: u.blocked_avatar || '',
                        blockedDate: new Date(u.created_at).toLocaleDateString('en-US', {
                            month: 'short', day: '2-digit', year: 'numeric'
                        })
                    })));
                }
            }

            // Fetch active sessions (simplified - current session only for now)
            setSessions([{
                id: 'current',
                device: 'Current Device',
                location: 'Your Location',
                isActiveNow: true,
                lastActive: 'Now',
                icon: 'devices'
            }]);

        } catch (err: any) {
            console.error("[PrivacySettings] Error fetching:", err);
        } finally {
            setIsLoading(false);
        }
    }, [getUserId]);

    useEffect(() => {
        fetchPrivacyData();
    }, [fetchPrivacyData]);

    const toggleVisibility = (key: keyof typeof visibility) => {
        setVisibility(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const setActivityStatus = (status: string) => {
        setVisibility(prev => ({ ...prev, activityStatus: status }));
    };

    const toggleDataPermission = (key: keyof typeof dataPermissions) => {
        setDataPermissions(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const unblockUser = async (blockedUserId: string) => {
        const userId = getUserId();
        if (!userId) return;

        try {
            // Optimistic update
            setBlockedUsers(prev => prev.filter(u => u.id !== blockedUserId));

            const response = await apiCall('/user/unblock', {
                method: 'POST',
                body: JSON.stringify({
                    blocker_id: userId,
                    blocked_id: blockedUserId
                })
            });

            if (!response.ok) {
                // Revert on error
                fetchPrivacyData();
                const data = await response.json();
                alert("Failed to unblock: " + (data.error || 'Unknown error'));
            }
        } catch (err: any) {
            console.error("[PrivacySettings] Unblock error:", err);
            fetchPrivacyData();
        }
    };

    const logoutSession = (id: string) => {
        // For now, just remove from UI (session management would need more backend work)
        if (id === 'current') {
            alert("Cannot logout current session from here. Use the Logout button.");
            return;
        }
        setSessions(prev => prev.filter(s => s.id !== id));
    };

    const saveSettings = async () => {
        const userId = getUserId();
        if (!userId) {
            alert("Please login first");
            return;
        }

        try {
            setIsSaving(true);

            const response = await apiCall('/user/privacy-settings', {
                method: 'PUT',
                body: JSON.stringify({
                    user_id: userId,
                    is_visible: visibility.isPublic,
                    is_incognito: visibility.isIncognito,
                    activity_status: visibility.activityStatus,
                    share_activity: dataPermissions.shareActivity,
                    personalized_ads: dataPermissions.personalizedAds
                })
            });

            if (response.ok) {
                alert("Privacy Settings Saved!");
            } else {
                const data = await response.json();
                throw new Error(data.error || 'Failed to save');
            }
        } catch (err: any) {
            console.error("[PrivacySettings] Save error:", err);
            alert("Failed to save: " + err.message);
        } finally {
            setIsSaving(false);
        }
    };

    return {
        visibility,
        dataPermissions,
        blockedUsers,
        sessions,
        toggleVisibility,
        setActivityStatus,
        toggleDataPermission,
        unblockUser,
        logoutSession,
        saveSettings,
        isLoading,
        isSaving
    };
};
