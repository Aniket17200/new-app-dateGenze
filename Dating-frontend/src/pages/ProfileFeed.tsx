import React from 'react';
import Sidebar from '../components/profile_feed/Sidebar';
import FilterHeader from '../components/profile_feed/FilterHeader';
import ProfileCard from '../components/profile_feed/ProfileCard';
import { useCardStack } from '../hooks/useCardStack';

const ProfileFeed: React.FC = () => {
    const {
        currentProfile,
        handlePass,
        handleConnect,
        handleSuperLike,
        isLoading,
        error,
        matchNotification,
        refreshFeed,
        filters,
        toggleFilter,
    } = useCardStack();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white h-screen overflow-hidden flex">
            <Sidebar />

            <main className="flex-1 flex flex-col relative h-full overflow-hidden bg-background-light dark:bg-background-dark">
                <FilterHeader activeFilters={filters} onToggle={toggleFilter} />

                <div className="flex-1 w-full flex flex-col items-center justify-center p-4 relative">
                    {/* Background Decorative Blobs */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-overlay"></div>
                        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-overlay"></div>
                    </div>

                    {/* Match Notification */}
                    {matchNotification && (
                        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
                            <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full shadow-2xl font-bold text-lg flex items-center gap-3">
                                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                                {matchNotification}
                                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                            </div>
                        </div>
                    )}

                    {/* Loading State */}
                    {isLoading ? (
                        <div className="z-10 text-center">
                            <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent mx-auto mb-4"></div>
                            <p className="text-gray-500 font-medium">Finding people near you...</p>
                        </div>
                    ) : error ? (
                        <div className="z-10 text-center">
                            <span className="material-symbols-outlined text-6xl text-red-400 mb-4">error</span>
                            <h3 className="text-xl font-bold mb-2 text-red-500">Something went wrong</h3>
                            <p className="text-gray-500 mb-4">{error}</p>
                            <button
                                onClick={refreshFeed}
                                className="px-6 py-2 bg-primary text-white rounded-full font-bold hover:bg-blue-600 transition-colors"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : currentProfile ? (
                        <ProfileCard
                            profile={currentProfile}
                            onPass={handlePass}
                            onConnect={handleConnect}
                            onSuperLike={handleSuperLike}
                        />
                    ) : (
                        <div className="z-10 text-center">
                            <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">explore</span>
                            <h3 className="text-xl font-bold mb-2">That's everyone!</h3>
                            <p className="text-gray-500 mb-4">Check back later for more profiles.</p>
                            <button
                                onClick={refreshFeed}
                                className="px-6 py-2 bg-primary text-white rounded-full font-bold hover:bg-blue-600 transition-colors"
                            >
                                Refresh Feed
                            </button>
                        </div>
                    )}

                    {/* Keyboard Hint */}
                    {currentProfile && (
                        <div className="mt-12 hidden lg:flex items-center gap-6 opacity-40 text-sm font-semibold z-0">
                            <div className="flex items-center gap-2">
                                <span className="size-6 border border-gray-400 rounded flex items-center justify-center text-xs">←</span>
                                <span>Pass</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="size-6 border border-gray-400 rounded flex items-center justify-center text-xs">→</span>
                                <span>Connect</span>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ProfileFeed;

