import { useState, useEffect, useCallback } from 'react';
import { useAuth, apiCall } from '../context/AuthContext';

export interface NotificationSetting {
    id: string;
    label: string;
    description: string;
    icon: string;
    iconColor: string;
    enabled: boolean;
}

export type NotificationSection = 'push' | 'email';

const DEFAULT_PUSH_SETTINGS: NotificationSetting[] = [
    { id: 'newMatches', label: 'New Matches', description: 'Get notified instantly when you find a spark.', icon: 'favorite', iconColor: 'text-secondary', enabled: true },
    { id: 'messages', label: 'Messages', description: 'Receive alerts when matches send you a message.', icon: 'chat_bubble', iconColor: 'text-blue-500', enabled: true },
    { id: 'blindDate', label: 'Blind Date Updates', description: 'Status updates and reminders for scheduled dates.', icon: 'visibility_off', iconColor: 'text-purple-500', enabled: true },
    { id: 'superLikes', label: 'Super Likes & Views', description: 'Know when someone is really interested.', icon: 'star', iconColor: 'text-yellow-500', enabled: false },
];

const DEFAULT_EMAIL_SETTINGS: NotificationSetting[] = [
    { id: 'weekly', label: 'Weekly Highlight', description: 'A weekly summary of potential matches and activity.', icon: 'auto_awesome_motion', iconColor: 'text-gray-500', enabled: false },
    { id: 'promos', label: 'Promotions & Tips', description: 'Exclusive premium offers and dating advice.', icon: 'local_offer', iconColor: 'text-green-500', enabled: true },
];

export const useNotificationSettings = () => {
    const { getUserId } = useAuth();
    const [pushSettings, setPushSettings] = useState(DEFAULT_PUSH_SETTINGS);
    const [emailSettings, setEmailSettings] = useState(DEFAULT_EMAIL_SETTINGS);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Fetch notification settings from backend
    const fetchSettings = useCallback(async () => {
        const userId = getUserId();
        if (!userId) {
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);
            const response = await apiCall(`/user/notification-settings?user_id=${userId}`, {
                method: 'GET'
            });

            if (response.ok) {
                const data = await response.json();
                if (data.settings) {
                    // Merge with defaults to handle any new settings
                    if (data.settings.push) {
                        setPushSettings(prev => prev.map(s => ({
                            ...s,
                            enabled: data.settings.push[s.id] ?? s.enabled
                        })));
                    }
                    if (data.settings.email) {
                        setEmailSettings(prev => prev.map(s => ({
                            ...s,
                            enabled: data.settings.email[s.id] ?? s.enabled
                        })));
                    }
                }
            }
            // If no settings exist yet, use defaults (no error)
            setError(null);
        } catch (err: any) {
            console.error("[NotificationSettings] Error fetching:", err);
            // Use defaults on error
            setError(null);
        } finally {
            setIsLoading(false);
        }
    }, [getUserId]);

    useEffect(() => {
        fetchSettings();
    }, [fetchSettings]);

    const toggleSetting = (section: NotificationSection, id: string) => {
        if (section === 'push') {
            setPushSettings(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
        } else {
            setEmailSettings(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
        }
    };

    const saveSettings = async () => {
        const userId = getUserId();
        if (!userId) {
            alert("Please login first");
            return;
        }

        try {
            setIsSaving(true);

            // Convert arrays to key-value objects
            const pushObj: Record<string, boolean> = {};
            pushSettings.forEach(s => { pushObj[s.id] = s.enabled; });

            const emailObj: Record<string, boolean> = {};
            emailSettings.forEach(s => { emailObj[s.id] = s.enabled; });

            const response = await apiCall('/user/notification-settings', {
                method: 'PUT',
                body: JSON.stringify({
                    user_id: userId,
                    push: pushObj,
                    email: emailObj
                })
            });

            if (response.ok) {
                alert("Preferences Saved!");
            } else {
                const data = await response.json();
                throw new Error(data.error || 'Failed to save');
            }
        } catch (err: any) {
            console.error("[NotificationSettings] Save error:", err);
            alert("Failed to save preferences: " + err.message);
        } finally {
            setIsSaving(false);
        }
    };

    return {
        pushSettings,
        emailSettings,
        toggleSetting,
        saveSettings,
        isLoading,
        isSaving,
        error
    };
};
