import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth, apiCall } from '../../context/AuthContext';

const Sidebar: React.FC = () => {
    const location = useLocation();
    const { getUserId } = useAuth();
    const [profileData, setProfileData] = useState<{ name: string; avatar: string; completionPercent: number } | null>(null);
    const [unreadCount, setUnreadCount] = useState(0);

    const isActive = (path: string) => location.pathname === path;

    useEffect(() => {
        const fetchData = async () => {
            const userId = getUserId();
            if (!userId) return;

            try {
                // Fetch profile
                const profileRes = await apiCall(`/user/profile?user_id=${userId}`, { method: 'GET' });
                if (profileRes.ok) {
                    const data = await profileRes.json();
                    if (data.profile) {
                        const fields = ['name', 'bio', 'city', 'interests', 'avatar'];
                        const filledFields = fields.filter(f => {
                            const val = data.profile[f];
                            if (Array.isArray(val)) return val.length > 0;
                            return val && val.length > 0;
                        });
                        const percent = Math.round((filledFields.length / fields.length) * 100);

                        setProfileData({
                            name: data.profile.name || 'My Profile',
                            avatar: data.profile.avatar || '',
                            completionPercent: percent
                        });
                    }
                }

                // Fetch unread count
                const convRes = await apiCall(`/conversations?user_id=${userId}`, { method: 'GET' });
                if (convRes.ok) {
                    const convData = await convRes.json();
                    const totalUnread = (convData.conversations || []).reduce(
                        (sum: number, c: any) => sum + (c.unread_count || 0), 0
                    );
                    setUnreadCount(totalUnread);
                }
            } catch (err) {
                console.error('[Sidebar] Error:', err);
            }
        };

        fetchData();
    }, [getUserId]);

    return (
        <aside className="w-80 h-full hidden xl:flex flex-col bg-surface-light dark:bg-surface-dark border-r border-[#f0f2f4] dark:border-[#2a3441] p-6 z-20">
            {/* Logo Area */}
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
                    <span className="material-symbols-outlined text-2xl">favorite</span>
                </div>
                <div className="flex flex-col">
                    <h1 className="text-xl font-extrabold tracking-tight">Spark</h1>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Premium Dating</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col gap-2 flex-1">
                <Link to="/profile-feed" className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all hover:scale-[1.02] ${isActive('/profile-feed') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined">style</span>
                    <span className="font-bold text-sm">Discover</span>
                </Link>
                <Link className="flex items-center gap-4 px-4 py-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-gray-500 dark:text-gray-400 hover:text-primary" to="/messages">
                    <span className="material-symbols-outlined">chat_bubble</span>
                    <span className="font-bold text-sm">Messages</span>
                    {unreadCount > 0 && (
                        <span className="ml-auto bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{unreadCount}</span>
                    )}
                </Link>
                <Link className="flex items-center gap-4 px-4 py-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-gray-500 dark:text-gray-400 hover:text-primary" to="/blind-date">
                    <span className="material-symbols-outlined w-6" style={{ fontVariationSettings: "'FILL' 1" }}>visibility_off</span>
                    <span className="font-bold text-sm">Blind Dates</span>
                </Link>
                <Link className="flex items-center gap-4 px-4 py-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-gray-500 dark:text-gray-400 hover:text-primary" to="/matches">
                    <span className="material-symbols-outlined">favorite_border</span>
                    <span className="font-bold text-sm">Matches</span>
                </Link>
            </nav>

            {/* User Profile Mini */}
            <div className="mt-auto">
                <Link to="/my-profile" className="p-4 rounded-3xl bg-background-light dark:bg-background-dark border border-gray-100 dark:border-gray-800 flex items-center gap-3 cursor-pointer hover:shadow-md transition-shadow">
                    <div
                        className="size-12 rounded-full bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm bg-gray-200 flex items-center justify-center"
                        style={{ backgroundImage: profileData?.avatar ? `url("${profileData.avatar}")` : 'none' }}
                    >
                        {!profileData?.avatar && (
                            <span className="material-symbols-outlined text-gray-400">person</span>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <p className="font-bold text-sm">{profileData?.name || 'My Profile'}</p>
                        <p className="text-xs text-primary font-medium">
                            {profileData ? `${profileData.completionPercent}% Complete` : 'Loading...'}
                        </p>
                    </div>
                    <span className="material-symbols-outlined ml-auto text-gray-400">chevron_right</span>
                </Link>
            </div>
        </aside>
    );
};

export default Sidebar;

