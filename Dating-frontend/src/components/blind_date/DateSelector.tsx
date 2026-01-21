import React from 'react';
import type { DateOption } from '../../hooks/useBlindDateForm';

interface DateSelectorProps {
    dates: DateOption[];
    selected: string;
    onSelect: (date: string) => void;
}

const DateSelector: React.FC<DateSelectorProps> = ({ dates, selected, onSelect }) => {
    return (
        <div className="mb-8">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 block flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">today</span> Select Date
            </label>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                {dates.map((dateObj) => {
                    const isSelected = selected === dateObj.fullDate;
                    return (
                        <label key={dateObj.fullDate} className="cursor-pointer group min-w-[90px] flex-shrink-0">
                            <input
                                type="radio"
                                name="date"
                                className="peer sr-only"
                                checked={isSelected}
                                onChange={() => onSelect(dateObj.fullDate)}
                            />
                            <div className={`flex flex-col items-center justify-center py-4 px-2 rounded-3xl border-2 transition-all btn-press ${isSelected
                                    ? 'border-primary bg-primary text-white shadow-lg shadow-primary/30'
                                    : 'border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-900 bg-white dark:bg-surface-dark text-gray-400'
                                }`}>
                                <span className={`text-xs font-bold mb-1 ${isSelected ? 'opacity-80' : ''}`}>{dateObj.day}</span>
                                <span className={`text-2xl font-black tracking-tight ${isSelected ? '' : 'text-gray-800 dark:text-gray-200 group-hover:text-primary'}`}>
                                    {dateObj.date}
                                </span>
                                {isSelected && <span className="mt-1 size-1.5 rounded-full bg-white"></span>}
                            </div>
                        </label>
                    );
                })}
            </div>
        </div>
    );
};

export default DateSelector;
