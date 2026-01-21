import React from 'react';
import type { MatchProfile } from '../../types/matches';
import { useNavigate } from 'react-router-dom';

interface MatchCardProps {
    profile: MatchProfile;
}

const MatchCard: React.FC<MatchCardProps> = ({ profile }) => {
    const navigate = useNavigate();

    // Dynamic Styles based on Status
    const isSuperLike = profile.status === 'superlike';
    const isReconnect = profile.status === 'reconnect';

    const handleChat = () => {
        // Navigate to messaging app with specific chat selected
        // We use query parameter that MessagingApp can read, or just generic /messages
        // Ideally: /messages?chatId=...
        // Assuming profile.matchId is the conversation ID
        navigate('/messages');
        // Note: Currently MessagingApp doesn't parse query params to open chat automatically, 
        // but this at least navigates there.
        // Future enhancement: navigate(`/messages?open=${profile.matchId}`);
    };

    const containerClasses = `
    group relative flex flex-col rounded-[2.5rem] shadow-3d hover:shadow-3d-hover transition-all duration-300 hover:-translate-y-2 p-3
    ${isSuperLike
            ? 'bg-gradient-to-b from-purple-50 to-white dark:from-purple-900/20 dark:to-surface-dark border-2 border-purple-100 dark:border-purple-900/30'
            : 'bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700'
        }
    ${isReconnect ? 'opacity-90 hover:opacity-100' : ''}
  `;

    const imageFilter = isReconnect ? 'grayscale(100%)' : 'none';

    return (
        <div className={containerClasses}>
            <div className={`relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-gray-100`}>
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${profile.image})`, filter: imageFilter }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"></div>

                {/* Badges */}
                <div className="absolute top-4 left-4">
                    {profile.status === 'new' && (
                        <span className="px-3 py-1 bg-secondary/90 backdrop-blur-md text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px] font-bold">auto_awesome</span> New Match
                        </span>
                    )}
                    {profile.status === 'online' && (
                        <span className="px-3 py-1 bg-green-500/90 backdrop-blur-md text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1 border border-green-400/50">
                            <span className="size-2 bg-white rounded-full animate-pulse"></span> Online
                        </span>
                    )}
                </div>

                {/* Super Like Star */}
                {isSuperLike && (
                    <div className="absolute top-4 right-4">
                        <span className="size-10 bg-white/20 backdrop-blur-md text-purple-300 flex items-center justify-center rounded-full shadow-lg border border-white/20">
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        </span>
                    </div>
                )}

                {/* Info Content */}
                <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-2xl font-extrabold tracking-tight">{profile.name}, {profile.age}</h3>
                        {profile.isVerified && (
                            <span className="material-symbols-outlined text-blue-400 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                        )}
                    </div>
                    <p className="text-sm font-medium text-gray-200 line-clamp-1">{profile.city || profile.timeStatus}</p>

                    {/* Tags (Only for new/active) */}
                    {profile.tags && (
                        <div className="flex gap-2 mt-3">
                            {profile.tags.map((tag, i) => (
                                <span key={i} className="text-[10px] font-bold bg-white/20 backdrop-blur px-2 py-1 rounded-lg border border-white/10">{tag}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Action Bar */}
            <div className="mt-4 flex items-center justify-between px-3 pb-2">
                <div className="flex flex-col">
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${isSuperLike ? 'text-purple-400' : 'text-gray-400'}`}>
                        {isSuperLike ? 'Super Liked' : profile.status === 'active' ? 'Distance' : 'Status'}
                    </span>
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-200">{profile.timeStatus}</span>
                </div>

                <div className="flex gap-2">
                    {isReconnect ? (
                        <button className="btn-press h-11 px-6 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-bold text-sm shadow-button-3d hover:bg-gray-200 transition-all flex items-center gap-2">
                            <span>Reconnect</span>
                        </button>
                    ) : isSuperLike ? (
                        <button
                            onClick={handleChat}
                            className="btn-press h-11 px-6 rounded-full bg-purple-500 text-white font-bold text-sm shadow-button-3d shadow-purple-500/30 hover:bg-purple-600 transition-all flex items-center gap-2 w-full justify-center">
                            <span>Start Chat</span>
                            <span className="material-symbols-outlined text-[18px]">forum</span>
                        </button>
                    ) : (
                        <>
                            <button className="btn-press size-11 rounded-full border-2 border-gray-100 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors bg-white dark:bg-surface-dark shadow-button-3d">
                                <span className="material-symbols-outlined text-[22px]">{profile.status === 'new' ? 'visibility' : 'more_horiz'}</span>
                            </button>
                            <button
                                onClick={handleChat}
                                className={`btn-press rounded-full font-bold text-sm shadow-button-3d transition-all flex items-center justify-center gap-2 ${profile.status === 'new'
                                    ? 'h-11 px-6 bg-primary text-white shadow-primary/20 hover:bg-blue-600'
                                    : 'size-11 bg-primary text-white shadow-primary/20 hover:bg-blue-600'
                                    }`}>
                                {profile.status === 'new' ? (
                                    <><span>Chat</span><span className="material-symbols-outlined text-[18px]">send</span></>
                                ) : (
                                    <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
                                )}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MatchCard;
