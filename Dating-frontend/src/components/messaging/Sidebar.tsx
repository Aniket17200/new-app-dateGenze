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
        const fetchProfileData = async () => {
            const userId = getUserId();
            if (!userId) return;

            try {
                // Fetch profile
                const profileRes = await apiCall(`/user/profile?user_id=${userId}`, { method: 'GET' });
                if (profileRes.ok) {
                    const data = await profileRes.json();
                    if (data.profile) {
                        // Calculate completion percentage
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

                // Fetch unread message count
                const convRes = await apiCall(`/conversations?user_id=${userId}`, { method: 'GET' });
                if (convRes.ok) {
                    const convData = await convRes.json();
                    const totalUnread = (convData.conversations || []).reduce(
                        (sum: number, c: any) => sum + (c.unread_count || 0), 0
                    );
                    setUnreadCount(totalUnread);
                }
            } catch (err) {
                console.error('[Sidebar] Error fetching data:', err);
            }
        };

        fetchProfileData();
    }, [getUserId]);

    return (
        <aside className="w-20 lg:w-80 h-full flex flex-col bg-surface-light dark:bg-surface-dark border-r border-[#f0f2f4] dark:border-[#2a3441] p-4 lg:p-6 z-30 transition-all duration-300">
            <div className="flex items-center gap-3 mb-10 px-2 justify-center lg:justify-start">
                <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shrink-0">
                    <span className="material-symbols-outlined text-2xl">favorite</span>
                </div>
                <div className="hidden lg:flex flex-col">
                    <h1 className="text-xl font-extrabold tracking-tight">Spark</h1>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Premium Dating</p>
                </div>
            </div>

            <nav className="flex flex-col gap-2 flex-1">
                <Link to="/profile-feed" className={`flex items-center gap-4 px-3 lg:px-4 py-3 lg:py-4 rounded-2xl transition-all justify-center lg:justify-start group ${isActive('/profile-feed') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform">style</span>
                    <span className="font-bold text-sm hidden lg:block">Discover</span>
                </Link>

                <Link to="/messages" className={`flex items-center gap-4 px-3 lg:px-4 py-3 lg:py-4 rounded-2xl transition-all justify-center lg:justify-start group ${isActive('/messages') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform">chat_bubble</span>
                    <span className="font-bold text-sm hidden lg:block">Messages</span>
                    {unreadCount > 0 && (
                        <span className="hidden lg:block ml-auto bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{unreadCount}</span>
                    )}
                </Link>

                <Link to="/blind-date" className={`flex items-center gap-4 px-3 lg:px-4 py-3 lg:py-4 rounded-2xl transition-all justify-center lg:justify-start group ${isActive('/blind-date') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>visibility_off</span>
                    <span className="font-bold text-sm hidden lg:block">Blind Dates</span>
                </Link>

                <Link to="/matches" className={`flex items-center gap-4 px-3 lg:px-4 py-3 lg:py-4 rounded-2xl transition-all justify-center lg:justify-start group ${isActive('/matches') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform">favorite_border</span>
                    <span className="font-bold text-sm hidden lg:block">Matches</span>
                </Link>
            </nav>

            <div className="mt-auto">
                <Link to="/my-profile" className="p-2 lg:p-4 rounded-3xl bg-background-light dark:bg-background-dark border border-gray-100 dark:border-gray-800 flex items-center gap-3 cursor-pointer hover:shadow-md transition-shadow justify-center lg:justify-start">
                    <div
                        className="size-10 lg:size-12 rounded-full bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm shrink-0 bg-gray-200 flex items-center justify-center"
                        style={{ backgroundImage: profileData?.avatar ? `url("${profileData.avatar}")` : 'none' }}
                    >
                        {!profileData?.avatar && (
                            <span className="material-symbols-outlined text-gray-400">person</span>
                        )}
                    </div>
                    <div className="hidden lg:flex flex-col">
                        <p className="font-bold text-sm">{profileData?.name || 'My Profile'}</p>
                        <p className="text-xs text-primary font-medium">
                            {profileData ? `${profileData.completionPercent}% Complete` : 'Loading...'}
                        </p>
                    </div>
                </Link>
            </div>
        </aside>
    );
};

export default Sidebar;

