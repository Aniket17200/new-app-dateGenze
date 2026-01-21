import React from 'react';
import { useNavigate } from 'react-router-dom';

interface FilterHeaderProps {
    activeFilters: {
        verified: boolean;
        nearMe: boolean;
        newUsers: boolean;
        interests: boolean;
    };
    onToggle: (key: 'verified' | 'nearMe' | 'newUsers' | 'interests') => void;
}

const FilterHeader: React.FC<FilterHeaderProps> = ({ activeFilters, onToggle }) => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col w-full z-10 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
            {/* Top Nav */}
            <header className="flex items-center justify-between px-6 py-4 lg:px-10 relative">
                <div className="flex items-center gap-4 xl:hidden">
                    <button className="p-2 -ml-2 text-gray-600 dark:text-gray-300">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                    <h2 className="text-lg font-bold">Discover</h2>
                </div>

                {/* Center Segmented Control */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2">
                    <div className="flex bg-gray-100 dark:bg-gray-800 p-1.5 rounded-full">
                        <button className="px-6 py-2 rounded-full bg-white dark:bg-surface-dark shadow-sm text-primary font-bold text-sm transition-all">Visual Profiles</button>
                        <button onClick={() => navigate('/blind-date')} className="px-6 py-2 rounded-full text-gray-500 dark:text-gray-400 font-medium text-sm hover:text-gray-900 dark:hover:text-white transition-all">Blind Date</button>
                    </div>
                </div>

                <div className="flex flex-1 justify-end gap-4">
                    <button className="size-10 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors shadow-sm">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="size-10 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors shadow-sm">
                        <span className="material-symbols-outlined">tune</span>
                    </button>
                </div>
            </header>

            {/* Quick Filters */}
            <div className="px-6 pb-4 lg:px-10 flex gap-3 overflow-x-auto no-scrollbar">
                <button
                    onClick={() => onToggle('nearMe')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border whitespace-nowrap transition-colors ${activeFilters.nearMe
                            ? 'bg-primary/10 text-primary border-primary/20'
                            : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 hover:border-gray-300 text-gray-600 dark:text-gray-300'
                        }`}
                >
                    <span className="text-sm font-bold">Near Me</span>
                    <span className="material-symbols-outlined text-lg">near_me</span>
                </button>
                <button
                    onClick={() => onToggle('newUsers')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border whitespace-nowrap transition-colors ${activeFilters.newUsers
                            ? 'bg-primary/10 text-primary border-primary/20'
                            : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 hover:border-gray-300 text-gray-600 dark:text-gray-300'
                        }`}
                >
                    <span className="text-sm font-medium">New Users</span>
                </button>
                <button
                    onClick={() => onToggle('interests')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border whitespace-nowrap transition-colors ${activeFilters.interests
                            ? 'bg-primary/10 text-primary border-primary/20'
                            : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 hover:border-gray-300 text-gray-600 dark:text-gray-300'
                        }`}
                >
                    <span className="text-sm font-medium">Interests</span>
                    <span className="material-symbols-outlined text-lg">expand_more</span>
                </button>
                <button
                    onClick={() => onToggle('verified')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border whitespace-nowrap transition-colors ${activeFilters.verified
                            ? 'bg-primary/10 text-primary border-primary/20'
                            : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 hover:border-gray-300 text-gray-600 dark:text-gray-300'
                        }`}
                >
                    <span className="text-sm font-medium">Verified Only</span>
                    <span className="material-symbols-outlined text-lg bg-blue-100 text-blue-600 rounded-full text-[14px] p-0.5">verified</span>
                </button>
            </div>
        </div>
    );
};

export default FilterHeader;
