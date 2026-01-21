import React from 'react';
import Toggle from './Toggle';
import type { NotificationSetting } from '../../hooks/useNotificationSettings';

interface SettingsGroupProps {
    title: string;
    icon: string;
    iconBgColor: string;
    iconColor: string;
    settings: NotificationSetting[];
    onToggle: (id: string) => void;
}

const SettingsGroup: React.FC<SettingsGroupProps> = ({ title, icon, iconBgColor, iconColor, settings, onToggle }) => {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <span className={`size-10 rounded-full ${iconBgColor} ${iconColor} flex items-center justify-center border border-opacity-50 shadow-inner`}>
                    <span className="material-symbols-outlined text-sm">{icon}</span>
                </span>
                {title}
            </h3>
            <div className="flex flex-col gap-4">
                {settings.map((setting) => (
                    <div key={setting.id} className="flex items-center justify-between p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group">
                        <div className="flex items-center gap-4">
                            <div className={`size-12 rounded-full bg-white dark:bg-surface-dark shadow-sm flex items-center justify-center ${setting.iconColor} border border-gray-100 dark:border-gray-700 group-hover:scale-110 transition-transform`}>
                                <span className="material-symbols-outlined">{setting.icon}</span>
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 dark:text-white text-lg">{setting.label}</p>
                                <p className="text-xs text-gray-500 font-medium">{setting.description}</p>
                            </div>
                        </div>
                        <Toggle checked={setting.enabled} onChange={() => onToggle(setting.id)} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SettingsGroup;
