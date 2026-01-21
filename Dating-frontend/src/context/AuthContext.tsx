import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

// Constants for localStorage keys
const STORAGE_KEYS = {
    TOKEN: 'token',
    USER: 'user',
    PHONE_DATA: 'phone_auth_data'
};

interface User {
    id: string;
    phoneNumber?: string;
    email?: string;
    is_phone_verified: boolean;
    is_email_verified: boolean;
    is_profile_complete: boolean;
    [key: string]: any;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isEmailVerified: boolean;
    isProfileComplete: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
    updateUser: (userData: Partial<User>) => void;
    setProfileComplete: (status: boolean) => void;
    getUserId: () => string;
    getToken: () => string | null; // Added method
}

// Initial default state
const defaultState: AuthContextType = {
    user: null,
    isAuthenticated: false,
    isLoading: true,
    isEmailVerified: false,
    isProfileComplete: false,
    login: () => { },
    logout: () => { },
    updateUser: () => { },
    setProfileComplete: () => { },
    getUserId: () => '',
    getToken: () => null,
};

const AuthContext = createContext<AuthContextType>(defaultState);

export const useAuth = () => useContext(AuthContext);

// API Helper to automatically attach token
export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);

    // Ensure headers exist
    const headers = new Headers(options.headers || {});

    // Add Authorization header if token exists
    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    // Default to JSON content type if not specified and not FormData
    if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
        headers.set('Content-Type', 'application/json');
    }

    const config = {
        ...options,
        headers,
    };

    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}${endpoint}`, config);

    // Handle 401 Unauthorized globally
    if (response.status === 401) {
        window.dispatchEvent(new Event('auth:unauthorized'));
    }

    return response;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkAuth();

        // Listen for unauthorized events (401) from apiCall
        const handleUnauthorized = () => {
            logout();
        };
        window.addEventListener('auth:unauthorized', handleUnauthorized);

        return () => {
            window.removeEventListener('auth:unauthorized', handleUnauthorized);
        };
    }, []);

    const checkAuth = () => {
        const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
        const savedUser = localStorage.getItem(STORAGE_KEYS.USER);

        if (token && savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (error) {
                console.error("Failed to parse user data", error);
                localStorage.removeItem(STORAGE_KEYS.USER);
                localStorage.removeItem(STORAGE_KEYS.TOKEN);
            }
        }
        setIsLoading(false);
    };

    const login = (token: string, userData: User) => {
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
        localStorage.removeItem(STORAGE_KEYS.PHONE_DATA);
        setUser(null);
        setIsLoading(false);
    };

    const updateUser = (data: Partial<User>) => {
        if (!user) return;
        const updatedUser = { ...user, ...data };
        setUser(updatedUser);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updatedUser));
    };

    const setProfileComplete = (status: boolean) => {
        if (user) {
            updateUser({ is_profile_complete: status });
        }
    };

    const getUserId = () => {
        return user?.id || '';
    };

    const getToken = () => {
        return localStorage.getItem(STORAGE_KEYS.TOKEN);
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            isEmailVerified: !!user?.is_email_verified,
            isProfileComplete: !!user?.is_profile_complete,
            login,
            logout,
            updateUser,
            setProfileComplete,
            getUserId,
            getToken
        }}>
            {children}
        </AuthContext.Provider>
    );
};
