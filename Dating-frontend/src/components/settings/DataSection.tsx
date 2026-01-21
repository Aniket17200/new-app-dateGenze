import React from 'react';
import type { usePrivacySettings } from '../../hooks/usePrivacySettings';

type Props = Pick<ReturnType<typeof usePrivacySettings>, 'dataPermissions' | 'toggleDataPermission' | 'sessions' | 'logoutSession'>;

const DataSection: React.FC<Props> = ({ dataPermissions, toggleDataPermission, sessions, logoutSession }) => {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="size-8 rounded-full bg-green-50 dark:bg-green-900/20 text-green-600 flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">database</span>
                </span>
                Data & Permissions
            </h3>
            <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                    <input
                        type="checkbox"
                        className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary mt-0.5"
                        checked={dataPermissions.shareActivity}
                        onChange={() => toggleDataPermission('shareActivity')}
                    />
                    <div className="text-sm leading-tight">
                        <label className="font-bold text-gray-900 dark:text-white">Share activity with partners</label>
                        <p className="text-gray-500 text-xs mt-1">Allow trusted third-party partners to suggest better matches based on your activity.</p>
                    </div>
                </div>

                <div className="h-px bg-gray-100 dark:bg-gray-800"></div>

                <div className="flex items-start gap-4">
                    <input
                        type="checkbox"
                        className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary mt-0.5"
                        checked={dataPermissions.personalizedAds}
                        onChange={() => toggleDataPermission('personalizedAds')}
                    />
                    <div className="text-sm leading-tight">
                        <label className="font-bold text-gray-900 dark:text-white">Personalized Recommendations</label>
                        <p className="text-gray-500 text-xs mt-1">Receive recommendations based on interests.</p>
                    </div>
                </div>

                <div className="h-px bg-gray-100 dark:bg-gray-800"></div>

                <div className="flex flex-col gap-4">
                    <h4 className="font-bold text-gray-900 dark:text-white">Active Sessions</h4>
                    {sessions.map((session) => (
                        <div key={session.id} className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-4 flex items-center justify-between border border-gray-100 dark:border-gray-700">
                            <div className="flex items-center gap-4">
                                <div className="size-10 rounded-full bg-white dark:bg-surface-dark flex items-center justify-center text-gray-500 shadow-sm">
                                    <span className="material-symbols-outlined">{session.icon}</span>
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 dark:text-white text-sm">{session.device}</p>
                                    <p className="text-xs text-gray-500 font-medium flex items-center gap-1">
                                        {session.isActiveNow && <span className="size-1.5 rounded-full bg-green-500"></span>}
                                        {session.isActiveNow ? 'Active now' : `Last active ${session.lastActive}`} • {session.location}
                                    </p>
                                </div>
                            </div>
                            {session.isActiveNow ? (
                                <span className="text-xs font-bold text-gray-400">Current Device</span>
                            ) : (
                                <button onClick={() => logoutSession(session.id)} className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors">Log out</button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DataSection;
