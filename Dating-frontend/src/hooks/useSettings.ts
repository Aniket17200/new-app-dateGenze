import { useState, useEffect, useCallback, type ChangeEvent } from 'react';
import { useAuth, apiCall } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export interface SettingsState {
    account: {
        displayName: string;
        fullName: string;
        dateOfBirth: string;
        birthMonth: string;
        birthDay: string;
        birthYear: string;
        email: string;
        phone: string;
        bio: string;
        isEmailVerified: boolean;
        isPhoneVerified: boolean;
    };
    discovery: {
        preferredGender: string;
        ageMin: number;
        ageMax: number;
        ageRange: [number, number]; // For component compatibility
        maxDistance: number;
        distance: number; // For component compatibility (alias for maxDistance)
        isGlobal: boolean;
    };
    notifications: {
        newMatches: boolean;
        messages: boolean;
        promotions: boolean;
    };
}

const defaultSettings: SettingsState = {
    account: {
        displayName: '',
        fullName: '',
        dateOfBirth: '',
        birthMonth: 'January',
        birthDay: '1',
        birthYear: '2000',
        email: '',
        phone: '',
        bio: '',
        isEmailVerified: false,
        isPhoneVerified: false
    },
    discovery: {
        preferredGender: 'any',
        ageMin: 18,
        ageMax: 50,
        ageRange: [18, 50],
        maxDistance: 50,
        distance: 50,
        isGlobal: false
    },
    notifications: {
        newMatches: true,
        messages: true,
        promotions: false
    }
};

export const useSettings = () => {
    const { getUserId, logout } = useAuth();
    const navigate = useNavigate();
    const [settings, setSettings] = useState<SettingsState>(defaultSettings);
    const [avatar, setAvatar] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasChanges, setHasChanges] = useState(false);

    // Fetch settings from API
    const fetchSettings = useCallback(async () => {
        const userId = getUserId();
        if (!userId) {
            setError("Not authenticated");
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);
            const response = await apiCall(`/user/settings?user_id=${userId}`, {
                method: 'GET'
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to fetch settings');
            }

            const data = await response.json();
            console.log("[Settings] Loaded settings");

            // Fetch user profile for avatar
            try {
                const profileRes = await apiCall(`/user/profile?user_id=${userId}`, { method: 'GET' });
                if (profileRes.ok) {
                    const profileData = await profileRes.json();
                    if (profileData.profile?.avatar) {
                        setAvatar(profileData.profile.avatar);
                    }
                }
            } catch {
                // Avatar fetch failed, continue with default
            }

            const s = data.settings;
            const ageMin = s.discovery?.ageMin || 18;
            const ageMax = s.discovery?.ageMax || 50;
            const maxDist = s.discovery?.maxDistance || 50;

            // Parse dateOfBirth into components
            let birthMonth = 'January', birthDay = '1', birthYear = '2000';
            if (s.account?.dateOfBirth) {
                const dob = new Date(s.account.dateOfBirth);
                const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
                birthMonth = months[dob.getMonth()];
                birthDay = String(dob.getDate());
                birthYear = String(dob.getFullYear());
            }

            setSettings({
                account: {
                    displayName: s.account?.displayName || '',
                    fullName: s.account?.fullName || '',
                    dateOfBirth: s.account?.dateOfBirth || '',
                    birthMonth,
                    birthDay,
                    birthYear,
                    email: s.account?.email || '',
                    phone: s.account?.phone || '',
                    bio: s.account?.bio || '',
                    isEmailVerified: s.account?.isEmailVerified || false,
                    isPhoneVerified: s.account?.isPhoneVerified || false
                },
                discovery: {
                    preferredGender: s.discovery?.preferredGender || 'any',
                    ageMin,
                    ageMax,
                    ageRange: [ageMin, ageMax] as [number, number],
                    maxDistance: maxDist,
                    distance: maxDist,
                    isGlobal: false
                },
                notifications: {
                    newMatches: true,
                    messages: true,
                    promotions: false
                }
            });
            setError(null);
        } catch (err: any) {
            console.error("[Settings] Error:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [getUserId]);

    useEffect(() => {
        fetchSettings();
    }, [fetchSettings]);

    // Handle Text Inputs
    const handleAccountChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setSettings(prev => ({
            ...prev,
            account: { ...prev.account, [name]: value }
        }));
        setHasChanges(true);
    };

    // Handle Toggles
    const toggleNotification = (key: keyof typeof settings.notifications) => {
        setSettings(prev => ({
            ...prev,
            notifications: { ...prev.notifications, [key]: !prev.notifications[key] }
        }));
        setHasChanges(true);
    };

    const toggleGlobal = () => {
        setSettings(prev => ({
            ...prev,
            discovery: { ...prev.discovery, isGlobal: !prev.discovery.isGlobal }
        }));
        setHasChanges(true);
    };

    // Handle Slider
    const handleDistanceChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        setSettings(prev => ({
            ...prev,
            discovery: { ...prev.discovery, maxDistance: value, distance: value }
        }));
        setHasChanges(true);
    };

    // Handle Age Range
    const handleAgeChange = (type: 'min' | 'max', value: number) => {
        setSettings(prev => {
            const newAgeMin = type === 'min' ? value : prev.discovery.ageMin;
            const newAgeMax = type === 'max' ? value : prev.discovery.ageMax;
            return {
                ...prev,
                discovery: {
                    ...prev.discovery,
                    ageMin: newAgeMin,
                    ageMax: newAgeMax,
                    ageRange: [newAgeMin, newAgeMax] as [number, number]
                }
            };
        });
        setHasChanges(true);
    };

    // Handle Gender Preference
    const handleGenderPreference = (gender: string) => {
        setSettings(prev => ({
            ...prev,
            discovery: { ...prev.discovery, preferredGender: gender }
        }));
        setHasChanges(true);
    };

    // Save Changes
    const saveChanges = async () => {
        const userId = getUserId();
        if (!userId) return;

        try {
            setIsSaving(true);

            // Format Date of Birth
            const monthMap: Record<string, number> = {
                'January': 0, 'February': 1, 'March': 2, 'April': 3, 'May': 4, 'June': 5,
                'July': 6, 'August': 7, 'September': 8, 'October': 9, 'November': 10, 'December': 11
            };
            const month = monthMap[settings.account.birthMonth] || 0;
            const day = parseInt(settings.account.birthDay) || 1;
            const year = parseInt(settings.account.birthYear) || 2000;
            // Validate date
            const dob = new Date(year, month, day);
            if (dob.getMonth() !== month || dob.getDate() !== day) {
                alert("Invalid date of birth. Please check the day and month.");
                setIsSaving(false);
                return;
            }

            // Manual YYYY-MM-DD string construction
            const dobString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

            const response = await apiCall('/user/settings', {
                method: 'PUT',
                body: JSON.stringify({
                    user_id: userId,
                    full_name: settings.account.fullName,
                    display_name: settings.account.displayName,
                    date_of_birth: dobString,
                    bio: settings.account.bio,
                    preferred_gender: settings.discovery.preferredGender,
                    age_min: settings.discovery.ageMin,
                    age_max: settings.discovery.ageMax,
                    max_distance: settings.discovery.maxDistance
                })
            });

            if (response.ok) {
                setHasChanges(false);
                alert("Settings saved successfully!");
            } else {
                const data = await response.json();
                throw new Error(data.error || 'Failed to save settings');
            }
        } catch (err: any) {
            console.error("[Settings] Save error:", err);
            alert("Failed to save: " + err.message);
        } finally {
            setIsSaving(false);
        }
    };

    // Delete Account
    const deleteAccount = async () => {
        const userId = getUserId();
        if (!userId) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete your account? This action cannot be undone."
        );
        if (!confirmed) return;

        try {
            const response = await apiCall('/user/account', {
                method: 'DELETE',
                body: JSON.stringify({ user_id: userId })
            });

            if (response.ok) {
                alert("Account deleted successfully.");
                logout();
                navigate('/');
            } else {
                const data = await response.json();
                throw new Error(data.error || 'Failed to delete account');
            }
        } catch (err: any) {
            console.error("[Account] Delete error:", err);
            alert("Failed to delete account: " + err.message);
        }
    };

    // Logout
    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return {
        settings,
        avatar,
        isLoading,
        isSaving,
        error,
        hasChanges,
        handleAccountChange,
        toggleNotification,
        toggleGlobal,
        handleDistanceChange,
        handleAgeChange,
        handleGenderPreference,
        saveChanges,
        deleteAccount,
        handleLogout,
        refreshSettings: fetchSettings
    };
};
