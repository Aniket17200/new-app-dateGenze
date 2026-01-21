import React from 'react';
import Toggle from './Toggle';
import type { SettingsState } from '../../hooks/useSettings';

interface Props {
    discovery: SettingsState['discovery'];
    onDistanceChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onGlobalToggle: () => void;
}

const DiscoverySection: React.FC<Props> = ({ discovery, onDistanceChange, onGlobalToggle }) => {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="size-8 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-500 flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">visibility</span>
                </span>
                Discovery Settings
            </h3>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                        <label className="font-bold text-gray-900 dark:text-white">Distance Preference</label>
                        <span className="text-primary font-bold">{discovery.distance} miles</span>
                    </div>
                    <input
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                        max="100" min="1"
                        type="range"
                        value={discovery.distance}
                        onChange={onDistanceChange}
                    />
                    <div className="flex justify-between text-xs text-gray-400 font-bold uppercase">
                        <span>1 mi</span>
                        <span>100 mi</span>
                    </div>
                </div>
                <div className="h-px bg-gray-100 dark:bg-gray-800"></div>
                <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                        <label className="font-bold text-gray-900 dark:text-white">Age Range</label>
                        <span className="text-primary font-bold">{discovery.ageRange[0]} - {discovery.ageRange[1]}</span>
                    </div>
                    {/* Simplified visual representation for dual slider */}
                    <div className="relative h-2 bg-gray-200 rounded-lg w-full">
                        <div className="absolute h-full bg-primary rounded-lg left-[20%] right-[40%]"></div>
                        <div className="absolute size-4 bg-white border-2 border-primary rounded-full top-1/2 -translate-y-1/2 left-[20%] shadow-md cursor-grab"></div>
                        <div className="absolute size-4 bg-white border-2 border-primary rounded-full top-1/2 -translate-y-1/2 right-[40%] shadow-md cursor-grab"></div>
                    </div>
                </div>
                <div className="h-px bg-gray-100 dark:bg-gray-800"></div>
                <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                        <p className="font-bold text-gray-900 dark:text-white">Global Mode</p>
                        <p className="text-sm text-gray-500 font-medium">See people from around the world</p>
                    </div>
                    <Toggle checked={discovery.isGlobal} onChange={onGlobalToggle} />
                </div>
            </div>
        </div>
    );
};

export default DiscoverySection;
