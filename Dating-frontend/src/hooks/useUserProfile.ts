import { useState, useEffect, useCallback } from 'react';
import { useAuth, apiCall } from '../context/AuthContext';

export interface BasicInfo {
    icon: string;
    label: string;
    value: string;
    color: string;
    textColor: string;
}

export interface UserProfile {
    id: string;
    name: string;
    displayName: string;
    age: number;
    gender: string;
    avatar: string;
    location: string;
    city: string;
    country: string;
    distance: string;
    badges: string[];
    stats: {
        likes: string;
        views: string;
        boostActive: boolean;
    };
    about: string;
    basics: BasicInfo[];
    gallery: string[];
    passions: string[];
    prompt: {
        title: string;
        answer: string;
    };
    isVerified: boolean;
    email: string;
    phone: string;
}

export const useUserProfile = () => {
    const { getUserId } = useAuth();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = useCallback(async () => {
        const userId = getUserId();
        if (!userId) {
            setError("Not authenticated");
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);
            const response = await apiCall(`/user/profile?user_id=${userId}`, {
                method: 'GET'
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to fetch profile');
            }

            const data = await response.json();
            console.log("[Profile] Loaded profile data");

            const p = data.profile;

            // Transform API response to UserProfile format
            const transformedProfile: UserProfile = {
                id: p.id,
                name: p.name || 'User',
                displayName: p.displayName || p.name || 'User',
                age: p.age || 0,
                gender: p.gender || '',
                avatar: p.avatar || '',
                location: `${p.city || ''}, ${p.country || ''}`.replace(/^, |, $/g, ''),
                city: p.city || '',
                country: p.country || '',
                distance: 'Your location',
                badges: [],
                stats: {
                    likes: '0',
                    views: '0',
                    boostActive: false
                },
                about: p.bio || '',
                basics: buildBasicsFromProfile(p),
                gallery: p.gallery || [],
                passions: p.interests || [],
                prompt: {
                    title: 'A perfect day is...',
                    answer: p.bio ? `"${p.bio.slice(0, 100)}${p.bio.length > 100 ? '...' : ''}"` : '"Write your answer!"'
                },
                isVerified: p.isVerified || false,
                email: p.email || '',
                phone: p.phone || ''
            };

            setProfile(transformedProfile);
            setError(null);
        } catch (err: any) {
            console.error("[Profile] Error:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [getUserId]);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    const updateAbout = async (newAbout: string) => {
        const userId = getUserId();
        if (!userId || !profile) return;

        try {
            const response = await apiCall('/user/profile', {
                method: 'PUT',
                body: JSON.stringify({
                    user_id: userId,
                    bio: newAbout
                })
            });

            if (response.ok) {
                setProfile(prev => prev ? { ...prev, about: newAbout } : null);
            }
        } catch (err) {
            console.error("[Profile] Update error:", err);
        }
    };

    return {
        profile: profile || getDefaultProfile(),
        isLoading,
        error,
        updateAbout,
        refreshProfile: fetchProfile
    };
};

// Helper to build basics array from profile data
function buildBasicsFromProfile(p: any): BasicInfo[] {
    const basics: BasicInfo[] = [];

    if (p.city) {
        basics.push({
            icon: 'location_on',
            label: 'Location',
            value: p.city,
            color: 'bg-blue-50 dark:bg-blue-900/20',
            textColor: 'text-primary'
        });
    }

    if (p.gender) {
        basics.push({
            icon: 'person',
            label: 'Gender',
            value: p.gender.charAt(0).toUpperCase() + p.gender.slice(1),
            color: 'bg-purple-50 dark:bg-purple-900/20',
            textColor: 'text-purple-500'
        });
    }

    if (p.lookingFor) {
        basics.push({
            icon: 'favorite',
            label: 'Looking For',
            value: p.lookingFor,
            color: 'bg-pink-50 dark:bg-pink-900/20',
            textColor: 'text-pink-500'
        });
    }

    // Add age if available
    if (p.age) {
        basics.push({
            icon: 'cake',
            label: 'Age',
            value: `${p.age} years old`,
            color: 'bg-green-50 dark:bg-green-900/20',
            textColor: 'text-green-500'
        });
    }

    return basics;
}

// Default profile for loading state
function getDefaultProfile(): UserProfile {
    return {
        id: '',
        name: 'Loading...',
        displayName: '',
        age: 0,
        gender: '',
        avatar: '',
        location: '',
        city: '',
        country: '',
        distance: '',
        badges: [],
        stats: { likes: '0', views: '0', boostActive: false },
        about: '',
        basics: [],
        gallery: [],
        passions: [],
        prompt: { title: '', answer: '' },
        isVerified: false,
        email: '',
        phone: ''
    };
}
