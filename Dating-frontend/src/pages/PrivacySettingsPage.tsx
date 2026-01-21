import React from 'react';
import Sidebar from '../components/settings/Sidebar';
import SettingsNav from '../components/settings/SettingsNav';
import VisibilitySection from '../components/settings/VisibilitySection';
import DataSection from '../components/settings/DataSection';
import { usePrivacySettings } from '../hooks/usePrivacySettings';

const PrivacySettingsPage: React.FC = () => {
    const {
        visibility,
        toggleVisibility,
        setActivityStatus,
        dataPermissions,
        toggleDataPermission,
        sessions,
        logoutSession,
        blockedUsers,
        unblockUser,
        saveSettings
    } = usePrivacySettings();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white h-screen overflow-hidden flex selection:bg-primary/20">
            <Sidebar />

            <main className="flex-1 flex flex-col relative h-full overflow-hidden bg-background-light dark:bg-background-dark">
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
                                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Privacy Settings</h2>
                            </div>
                            <p className="text-sm text-gray-500 font-medium hidden md:block">Control who can see you and manage your data.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={saveSettings}
                                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-blue-600 text-white transition-all shadow-button-3d active:shadow-button-3d-active active:translate-y-[4px] text-sm font-bold"
                            >
                                <span className="material-symbols-outlined text-sm">shield</span>
                                Save Privacy
                            </button>
                            <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>
                            <button className="size-11 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary hover:border-primary/30 transition-all shadow-sm hover:shadow-md">
                                <span className="material-symbols-outlined">notifications</span>
                            </button>
                        </div>
                    </header>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto no-scrollbar p-6 lg:p-10 relative z-0">
                    <div className="max-w-[1200px] mx-auto pb-20">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                            {/* Settings Nav Sticky */}
                            <div className="lg:col-span-3">
                                <SettingsNav />
                            </div>

                            {/* Main Settings Forms */}
                            <div className="lg:col-span-9 flex flex-col gap-8">

                                <VisibilitySection
                                    visibility={visibility}
                                    toggleVisibility={toggleVisibility}
                                    setActivityStatus={setActivityStatus}
                                />

                                <DataSection
                                    dataPermissions={dataPermissions}
                                    toggleDataPermission={toggleDataPermission}
                                    sessions={sessions}
                                    logoutSession={logoutSession}
                                />

                                {/* Blocked Users Section */}
                                <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
                                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                        <span className="size-8 rounded-full bg-red-50 dark:bg-red-900/20 text-secondary flex items-center justify-center">
                                            <span className="material-symbols-outlined text-sm">block</span>
                                        </span>
                                        Blocked Contacts
                                    </h3>
                                    <div className="flex flex-col gap-4">
                                        <p className="text-sm text-gray-500 font-medium mb-2">These people won't be able to see your profile or send you messages.</p>
                                        {blockedUsers.map(user => (
                                            <div key={user.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                                                <div className="flex items-center gap-3">
                                                    <div className="size-10 rounded-full bg-gray-200 bg-cover bg-center" style={{ backgroundImage: `url('${user.avatar}')` }}></div>
                                                    <div>
                                                        <p className="font-bold text-gray-900 dark:text-white text-sm">{user.name}</p>
                                                        <p className="text-xs text-gray-400 font-medium">Blocked on {user.blockedDate}</p>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => unblockUser(user.id)}
                                                    className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 text-xs font-bold text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 hover:text-primary transition-all"
                                                >
                                                    Unblock
                                                </button>
                                            </div>
                                        ))}
                                        <button className="w-full mt-2 py-3 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl text-sm font-bold text-gray-500 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                                            <span className="material-symbols-outlined text-lg">add_circle</span>
                                            Block a new contact
                                        </button>
                                    </div>
                                </div>

                                {/* Data Download / Danger Zone */}
                                <div className="rounded-[2.5rem] p-8 border-2 border-red-100 dark:border-red-900/30 bg-red-50/50 dark:bg-red-900/10">
                                    <h3 className="text-xl font-bold mb-4 text-red-500 flex items-center gap-2">
                                        <span className="material-symbols-outlined">warning</span>
                                        Request Data
                                    </h3>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-bold text-gray-900 dark:text-white">Download My Data</p>
                                            <p className="text-sm text-gray-500 font-medium mt-1">Get a copy of everything you've shared on Spark.</p>
                                        </div>
                                        <button className="px-5 py-2.5 rounded-xl bg-white dark:bg-surface-dark text-gray-700 dark:text-gray-200 font-bold text-sm shadow-sm border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary transition-colors">
                                            Request Download
                                        </button>
                                    </div>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PrivacySettingsPage;
