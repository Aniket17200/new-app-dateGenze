import React from 'react';
import Sidebar from '../components/settings/Sidebar';
import AccountSection from '../components/settings/AccountSection';
import DiscoverySection from '../components/settings/DiscoverySection';
import NotificationSection from '../components/settings/NotificationSection';
import { useSettings } from '../hooks/useSettings';
import { Link } from 'react-router-dom';

const SettingsPage: React.FC = () => {
    const {
        settings,
        avatar,
        isLoading,
        isSaving,
        handleAccountChange,
        handleDistanceChange,
        toggleGlobal,
        toggleNotification,
        saveChanges,
        deleteAccount,
        handleLogout
    } = useSettings();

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
                                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Settings</h2>
                            </div>
                            <p className="text-sm text-gray-500 font-medium hidden md:block">Manage your account preferences and privacy.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={saveChanges}
                                disabled={isSaving}
                                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-blue-600 text-white transition-all shadow-button-3d active:shadow-button-3d-active active:translate-y-[4px] text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span className="material-symbols-outlined text-sm">{isSaving ? 'sync' : 'save'}</span>
                                {isSaving ? 'Saving...' : 'Save Changes'}
                            </button>
                            <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>
                            <button className="size-11 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary hover:border-primary/30 transition-all shadow-sm hover:shadow-md">
                                <span className="material-symbols-outlined">notifications</span>
                            </button>
                        </div>
                    </header>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 lg:p-10 relative z-0">
                    <div className="max-w-[1200px] mx-auto pb-20">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                            {/* Settings Nav Sticky */}
                            <div className="lg:col-span-3">
                                <div className="bg-white dark:bg-surface-dark rounded-[2rem] p-4 shadow-3d border border-gray-100 dark:border-gray-700 sticky top-6">
                                    <nav className="flex flex-col gap-1">
                                        <a className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-bold" href="#">
                                            <span className="material-symbols-outlined">person</span>
                                            Account
                                        </a>
                                        <Link to="/settings/privacy" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors font-medium">
                                            <span className="material-symbols-outlined">lock</span>
                                            Privacy
                                        </Link>
                                        <Link to="/settings/notifications" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors font-medium">
                                            <span className="material-symbols-outlined">notifications</span>
                                            Notifications
                                        </Link>
                                        <div className="h-px bg-gray-100 dark:bg-gray-700 my-2"></div>
                                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-bold">
                                            <span className="material-symbols-outlined">logout</span>
                                            Log Out
                                        </button>
                                    </nav>
                                </div>
                            </div>

                            {/* Main Settings Forms */}
                            <div className="lg:col-span-9 flex flex-col gap-8">
                                <AccountSection account={settings.account} avatar={avatar} onChange={handleAccountChange} />

                                <DiscoverySection
                                    discovery={settings.discovery}
                                    onDistanceChange={handleDistanceChange}
                                    onGlobalToggle={toggleGlobal}
                                />

                                <NotificationSection
                                    notifications={settings.notifications}
                                    onToggle={toggleNotification}
                                />

                                {/* Danger Zone */}
                                <div className="rounded-[2.5rem] p-8 border-2 border-red-100 dark:border-red-900/30 bg-red-50/50 dark:bg-red-900/10">
                                    <h3 className="text-xl font-bold mb-4 text-red-500 flex items-center gap-2">
                                        <span className="material-symbols-outlined">warning</span>
                                        Danger Zone
                                    </h3>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-bold text-gray-900 dark:text-white">Delete Account</p>
                                            <p className="text-sm text-gray-500 font-medium mt-1">Permanently remove your profile and all data.</p>
                                        </div>
                                        <button
                                            onClick={deleteAccount}
                                            className="px-5 py-2.5 rounded-xl bg-white dark:bg-surface-dark text-red-500 font-bold text-sm shadow-sm border border-red-100 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                        >
                                            Delete Account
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

export default SettingsPage;
