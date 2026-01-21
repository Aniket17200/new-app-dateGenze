import React from 'react';

interface TimeOption {
    id: string;
    label: string;
    timeRange: string;
    icon: string;
    iconColor: string;
}

interface TimeSelectorProps {
    selected: string;
    onSelect: (id: string) => void;
}

const TIMES: TimeOption[] = [
    { id: 'morning', label: 'Morning', timeRange: '8AM - 11AM', icon: 'wb_twilight', iconColor: 'text-orange-400' },
    { id: 'noon', label: 'Noon', timeRange: '12PM - 3PM', icon: 'sunny', iconColor: 'text-yellow-500' },
    { id: 'evening', label: 'Evening', timeRange: '6PM - 9PM', icon: 'nights_stay', iconColor: 'text-indigo-400' },
    { id: 'late', label: 'Late Night', timeRange: '9PM +', icon: 'wine_bar', iconColor: 'text-purple-400' },
];

const TimeSelector: React.FC<TimeSelectorProps> = ({ selected, onSelect }) => {
    return (
        <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 block flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">schedule</span> Preferred Time
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {TIMES.map((time) => {
                    const isSelected = selected === time.id;
                    return (
                        <label key={time.id} className="cursor-pointer">
                            <input
                                type="radio"
                                name="time"
                                className="peer sr-only"
                                checked={isSelected}
                                onChange={() => onSelect(time.id)}
                            />
                            <div className={`relative overflow-hidden flex flex-col gap-2 p-4 rounded-3xl border-2 transition-all h-full group ${isSelected
                                    ? 'bg-white dark:bg-surface-dark border-primary shadow-lg'
                                    : 'border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/40'
                                }`}>
                                <div className={`absolute top-0 right-0 p-3 transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                    <div className="size-5 rounded-full bg-primary text-white flex items-center justify-center">
                                        <span className="material-symbols-outlined text-xs">check</span>
                                    </div>
                                </div>
                                <span className={`material-symbols-outlined ${time.iconColor} text-3xl mb-1`}>{time.icon}</span>
                                <div>
                                    <span className="block font-bold text-sm text-gray-900 dark:text-white">{time.label}</span>
                                    <span className="block text-[10px] text-gray-400 font-bold mt-0.5">{time.timeRange}</span>
                                </div>
                            </div>
                        </label>
                    );
                })}
            </div>
        </div>
    );
};

export default TimeSelector;
