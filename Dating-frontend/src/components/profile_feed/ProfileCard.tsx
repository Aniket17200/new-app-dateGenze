import React from 'react';
import type { UserProfile } from '../../hooks/useCardStack';

interface ProfileCardProps {
    profile: UserProfile;
    onPass: () => void;
    onConnect: () => void;
    onSuperLike: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onPass, onConnect, onSuperLike }) => {
    return (
        <div className="relative w-full max-w-md h-[600px] z-10 group perspective-1000">
            {/* Stack Decoration Cards */}
            <div className="absolute top-4 left-0 right-0 mx-auto w-[90%] h-full bg-white dark:bg-surface-dark opacity-40 rounded-3xl shadow-lg transform translate-y-4 scale-95 border border-gray-100 dark:border-gray-700"></div>
            <div className="absolute top-2 left-0 right-0 mx-auto w-[95%] h-full bg-white dark:bg-surface-dark opacity-70 rounded-3xl shadow-lg transform translate-y-2 scale-[0.98] border border-gray-100 dark:border-gray-700"></div>

            {/* Active Card */}
            <div className="relative w-full h-full bg-white dark:bg-surface-dark rounded-3xl shadow-3d hover:shadow-3d-hover transition-all duration-500 ease-out transform overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col">

                {/* Image Section */}
                <div className="relative h-[65%] w-full overflow-hidden">
                    <div className="absolute top-4 left-4 z-20 flex gap-2">
                        {profile.isOnline && (
                            <span className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold rounded-full shadow-sm flex items-center gap-1">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                Online Now
                            </span>
                        )}
                        <span className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold rounded-full shadow-sm">
                            {profile.distance}
                        </span>
                    </div>

                    <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url('${profile.imageUrl}')` }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                        {profile.interests.map((interest, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-black/40 backdrop-blur-md border border-white/10 text-white text-xs font-semibold rounded-lg">
                                {interest}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Info Section */}
                <div className="flex-1 p-6 flex flex-col justify-between bg-white dark:bg-surface-dark relative">
                    <div>
                        <div className="flex justify-between items-start mb-1">
                            <div>
                                <h2 className="text-3xl font-extrabold text-[#111318] dark:text-white flex items-center gap-2">
                                    {profile.name}, {profile.age}
                                    {profile.isVerified && <span className="material-symbols-outlined text-blue-500 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>}
                                </h2>
                                <p className="text-gray-500 dark:text-gray-400 font-medium">{profile.city || profile.distance}</p>
                            </div>
                            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                <span className="material-symbols-outlined text-gray-400">more_horiz</span>
                            </button>
                        </div>
                        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                                "{profile.bio}"
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Action Bar */}
            <div className="absolute -bottom-6 left-0 right-0 mx-auto w-full max-w-[85%] z-30">
                <div className="glass-panel rounded-full p-2 flex items-center justify-between shadow-xl border border-white/40 ring-1 ring-black/5" style={{ background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(12px)' }}>
                    <button onClick={onPass} className="btn-press group/btn flex items-center justify-center size-14 rounded-full bg-white border-2 border-red-50 text-secondary shadow-button-3d hover:bg-red-50 transition-colors">
                        <span className="material-symbols-outlined text-3xl font-bold group-hover/btn:scale-110 transition-transform">close</span>
                    </button>
                    <button onClick={onSuperLike} className="btn-press group/btn flex items-center justify-center size-12 rounded-full bg-white border-2 border-purple-50 text-purple-500 shadow-button-3d hover:bg-purple-50 transition-colors">
                        <span className="material-symbols-outlined text-2xl group-hover/btn:scale-110 transition-transform text-fill-1" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    </button>
                    <button onClick={onConnect} className="btn-press group/btn flex items-center justify-center size-14 rounded-full bg-primary text-white shadow-button-3d shadow-blue-900/20 hover:bg-blue-600 transition-colors">
                        <span className="material-symbols-outlined text-3xl group-hover/btn:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfileCard;
