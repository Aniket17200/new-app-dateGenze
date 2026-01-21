import React from 'react';
import Toggle from './Toggle';
import type { SettingsState } from '../../hooks/useSettings';

interface Props {
    notifications: SettingsState['notifications'];
    onToggle: (key: keyof SettingsState['notifications']) => void;
}

const NotificationSection: React.FC<Props> = ({ notifications, onToggle }) => {
    const items = [
        { key: 'newMatches', label: 'New Matches', desc: 'Get notified when you have a new match', icon: 'favorite', color: 'text-secondary' },
        { key: 'messages', label: 'Messages', desc: 'Get notified when someone sends you a message', icon: 'chat_bubble', color: 'text-blue-500' },
        { key: 'promotions', label: 'Promotions', desc: 'Receive news about premium features', icon: 'campaign', color: 'text-green-500' },
    ];

    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="size-8 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-500 flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">notifications_active</span>
                </span>
                Notifications
            </h3>
            <div className="flex flex-col gap-4">
                {items.map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50">
                        <div className="flex items-center gap-4">
                            <div className={`size-10 rounded-full bg-white dark:bg-surface-dark shadow-sm flex items-center justify-center ${item.color}`}>
                                <span className="material-symbols-outlined">{item.icon}</span>
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 dark:text-white">{item.label}</p>
                                <p className="text-xs text-gray-500 font-medium">{item.desc}</p>
                            </div>
                        </div>
                        <Toggle
                            checked={notifications[item.key as keyof typeof notifications]}
                            onChange={() => onToggle(item.key as keyof typeof notifications)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NotificationSection;
