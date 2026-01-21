import React from 'react';
import Sidebar from '../components/settings/Sidebar';
import SettingsNav from '../components/settings/SettingsNav';
import SettingsGroup from '../components/settings/SettingsGroup';
import { useNotificationSettings } from '../hooks/useNotificationSettings';
import { Link } from 'react-router-dom';

const NotificationSettingsPage: React.FC = () => {
    const { pushSettings, emailSettings, toggleSetting, saveSettings } = useNotificationSettings();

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
                                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Notification Settings</h2>
                            </div>
                            <p className="text-sm text-gray-500 font-medium hidden md:block">Control how and when we reach out to you.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={saveSettings}
                                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-blue-600 text-white transition-all shadow-button-3d active:shadow-button-3d-active active:translate-y-[4px] text-sm font-bold"
                            >
                                <span className="material-symbols-outlined text-sm">save</span>
                                Save Changes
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
                                <SettingsNav />
                            </div>

                            {/* Main Settings Forms */}
                            <div className="lg:col-span-9 flex flex-col gap-8">

                                <SettingsGroup
                                    title="Push Notifications"
                                    icon="smartphone"
                                    iconBgColor="bg-blue-50 dark:bg-blue-900/20"
                                    iconColor="text-primary"
                                    settings={pushSettings}
                                    onToggle={(id) => toggleSetting('push', id)}
                                />

                                <SettingsGroup
                                    title="Email Preferences"
                                    icon="mail"
                                    iconBgColor="bg-orange-50 dark:bg-orange-900/20"
                                    iconColor="text-orange-500"
                                    settings={emailSettings}
                                    onToggle={(id) => toggleSetting('email', id)}
                                />

                                <div className="rounded-[2.5rem] p-6 border-2 border-dashed border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/20 text-center">
                                    <p className="text-sm font-medium text-gray-500">Need to update your email address? <Link className="text-primary font-bold hover:underline" to="/settings">Go to Account Settings</Link></p>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default NotificationSettingsPage;
