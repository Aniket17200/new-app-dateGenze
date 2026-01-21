import React from 'react';
import Toggle from './Toggle';
import type { usePrivacySettings } from '../../hooks/usePrivacySettings';

type Props = Pick<ReturnType<typeof usePrivacySettings>, 'visibility' | 'toggleVisibility' | 'setActivityStatus'>;

const VisibilitySection: React.FC<Props> = ({ visibility, toggleVisibility, setActivityStatus }) => {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="size-8 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">visibility</span>
                </span>
                Profile Visibility
            </h3>
            <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50">
                    <div className="flex items-center gap-4">
                        <div className="size-10 rounded-full bg-white dark:bg-surface-dark shadow-sm flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">public</span>
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 dark:text-white">Public Profile</p>
                            <p className="text-xs text-gray-500 font-medium">Allow your profile to be seen by everyone.</p>
                        </div>
                    </div>
                    <Toggle checked={visibility.isPublic} onChange={() => toggleVisibility('isPublic')} />
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50">
                    <div className="flex items-center gap-4">
                        <div className="size-10 rounded-full bg-white dark:bg-surface-dark shadow-sm flex items-center justify-center text-gray-700 dark:text-gray-300">
                            <span className="material-symbols-outlined">incognito</span>
                        </div>
                        <div>
                            <p className="font-bold text-gray-900 dark:text-white">Incognito Mode</p>
                            <p className="text-xs text-gray-500 font-medium">Only show profile to people you've liked.</p>
                        </div>
                    </div>
                    <Toggle checked={visibility.isIncognito} onChange={() => toggleVisibility('isIncognito')} />
                </div>

                <div className="h-px bg-gray-100 dark:bg-gray-800"></div>

                <div className="flex flex-col gap-3">
                    <label className="text-sm font-bold text-gray-900 dark:text-white mb-2 block">Who can see my activity status?</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {['Everyone', 'My Matches', 'Nobody'].map((option) => (
                            <label key={option} className="flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-blue-50/50 dark:has-[:checked]:bg-blue-900/10">
                                <input
                                    type="radio"
                                    name="activity_status"
                                    className="w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                                    checked={visibility.activityStatus === option.toLowerCase().replace(' ', '')}
                                    onChange={() => setActivityStatus(option.toLowerCase().replace(' ', ''))}
                                />
                                <span className="ml-3 text-sm font-bold text-gray-700 dark:text-gray-300">{option}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VisibilitySection;
