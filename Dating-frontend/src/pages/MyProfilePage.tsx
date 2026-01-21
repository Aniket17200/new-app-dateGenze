import React from 'react';
import Sidebar from '../components/my_profile/Sidebar';
import ProfileIdentityCard from '../components/my_profile/ProfileIdentityCard';
import InfoSection from '../components/my_profile/InfoSection';
import GalleryGrid from '../components/my_profile/GalleryGrid';
import { useUserProfile } from '../hooks/useUserProfile';
import { Link } from 'react-router-dom';
import { useAIReview } from '../hooks/useAIReview';
import AIReviewCard from '../components/my_profile/AIReviewCard';

const MyProfilePage: React.FC = () => {
    const { profile, isLoading, error } = useUserProfile();
    const { review, isLoading: aiLoading, error: aiError, generateReview } = useAIReview();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white h-screen overflow-hidden flex selection:bg-primary/20">
            <Sidebar />

            <main className="flex-1 flex flex-col relative h-full overflow-hidden bg-background-light dark:bg-background-dark">
                {/* ... existing header code ... */}
                {/* Background Blobs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute -top-[20%] right-[10%] w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-70"></div>
                    <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-pink-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-60"></div>
                </div>

                {/* Header */}
                <div className="flex flex-col w-full z-10 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 sticky top-0">
                    <header className="flex items-center justify-between px-6 py-5 lg:px-10">
                        <div className="flex flex-col gap-0.5">
                            <div className="flex items-center gap-3">
                                <button className="xl:hidden p-2 -ml-2 text-gray-600 dark:text-gray-300">
                                    <span className="material-symbols-outlined">menu</span>
                                </button>
                                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">My Profile</h2>
                                <span className="bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-300 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide shadow-sm flex items-center gap-1">
                                    <span className="material-symbols-outlined text-sm">visibility</span>
                                    Preview Mode
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 font-medium hidden md:block">This is how you appear to others on Spark.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link to="/settings" className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm text-sm font-bold text-gray-700 dark:text-gray-200">
                                <span className="material-symbols-outlined text-sm">settings</span>
                                Settings
                            </Link>
                            <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>
                            <button className="size-11 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary hover:border-primary/30 transition-all shadow-sm hover:shadow-md">
                                <span className="material-symbols-outlined">notifications</span>
                            </button>
                        </div>
                    </header>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 lg:p-10 relative z-0">
                    <div className="max-w-[1600px] mx-auto pb-20">
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4"></div>
                                <p className="text-gray-500 font-medium">Loading profile...</p>
                            </div>
                        ) : error ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <span className="material-symbols-outlined text-6xl text-red-400 mb-4">error</span>
                                <p className="text-lg font-medium text-red-500">{error}</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8">

                                {/* Left Column (Stats & Basics) */}
                                <div className="xl:col-span-4 flex flex-col gap-6 lg:gap-8">
                                    <ProfileIdentityCard profile={profile} />

                                    <InfoSection title="About Me">
                                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-medium whitespace-pre-wrap">
                                            {profile.about}
                                        </p>
                                    </InfoSection>

                                    <InfoSection title="The Basics">
                                        <div className="grid grid-cols-1 gap-4">
                                            {profile.basics.map((item, idx) => (
                                                <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                                    <div className={`size-10 rounded-full ${item.color} ${item.textColor} flex items-center justify-center`}>
                                                        <span className="material-symbols-outlined">{item.icon}</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-gray-400 font-bold uppercase">{item.label}</p>
                                                        <p className="font-bold text-gray-900 dark:text-white">{item.value}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </InfoSection>
                                </div>

                                {/* Right Column (Gallery & Passions) */}
                                <div className="xl:col-span-8 flex flex-col gap-6 lg:gap-8">
                                    <GalleryGrid images={profile.gallery} />

                                    <AIReviewCard
                                        review={review}
                                        isLoading={aiLoading}
                                        onGenerate={generateReview}
                                        error={aiError}
                                    />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                                        {/* Passions */}
                                        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700 flex flex-col">
                                            <div className="flex items-center gap-3 mb-6">
                                                <div className="size-10 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-500">
                                                    <span className="material-symbols-outlined">interests</span>
                                                </div>
                                                <h3 className="text-xl font-bold">Passions</h3>
                                            </div>
                                            <div className="flex flex-wrap gap-3">
                                                {profile.passions.map((passion, idx) => (
                                                    <span key={idx} className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-bold text-sm border border-transparent hover:border-primary hover:text-primary transition-colors cursor-default">
                                                        {passion}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Prompt Card */}
                                        <div className="bg-gradient-to-br from-primary to-blue-600 rounded-[2.5rem] p-8 shadow-3d text-white relative overflow-hidden flex flex-col justify-center">
                                            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                                            <div className="absolute bottom-0 left-0 w-[150px] h-[150px] bg-secondary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
                                            <div className="relative z-10">
                                                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 mb-4">
                                                    <span className="material-symbols-outlined text-sm">chat</span>
                                                    <span className="text-xs font-bold uppercase tracking-wide">My Prompt</span>
                                                </div>
                                                <h4 className="text-xl font-bold mb-3 opacity-90">{profile.prompt.title}</h4>
                                                <p className="text-2xl font-extrabold leading-tight">{profile.prompt.answer}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default MyProfilePage;
