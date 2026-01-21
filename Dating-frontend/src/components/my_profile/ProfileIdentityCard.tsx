import React from 'react';
import type { UserProfile } from '../../hooks/useUserProfile';

const ProfileIdentityCard: React.FC<{ profile: UserProfile }> = ({ profile }) => {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-4 shadow-3d relative group overflow-hidden">
            <div className="aspect-[4/5] w-full rounded-[2rem] bg-gray-100 bg-cover bg-center relative overflow-hidden shadow-inner" style={{ backgroundImage: `url('${profile.avatar}')` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
                    <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-3xl font-extrabold tracking-tight">{profile.name}, {profile.age}</h2>
                        <span className="material-symbols-outlined text-blue-400" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80 font-medium text-sm mb-4">
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        <span>{profile.location}</span>
                        <span className="mx-1">•</span>
                        <span>{profile.distance}</span>
                    </div>
                    <div className="flex gap-2">
                        {profile.badges.map(badge => (
                            <span key={badge} className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-xs font-bold">{badge}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-2">
                    <div className="size-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                        <span className="material-symbols-outlined text-sm">favorite</span>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 font-bold uppercase">Likes</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{profile.stats.likes}</p>
                    </div>
                </div>
                <div className="h-8 w-px bg-gray-100 dark:bg-gray-800"></div>
                <div className="flex items-center gap-2">
                    <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-sm">visibility</span>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 font-bold uppercase">Views</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{profile.stats.views}</p>
                    </div>
                </div>
                <div className="h-8 w-px bg-gray-100 dark:bg-gray-800"></div>
                <div className="flex items-center gap-2">
                    <div className="size-8 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center text-orange-500">
                        <span className="material-symbols-outlined text-sm">local_fire_department</span>
                    </div>
                    <div>
                        <p className="text-xs text-gray-400 font-bold uppercase">Boost</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{profile.stats.boostActive ? 'Active' : 'Inactive'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileIdentityCard;
