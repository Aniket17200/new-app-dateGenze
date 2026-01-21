import React from 'react';

interface InfoSectionProps {
    title: string;
    children: React.ReactNode;
}

const InfoSection: React.FC<InfoSectionProps> = ({ title, children }) => {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">{title}</h3>
                <button className="size-8 rounded-full bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center text-gray-400 transition-colors">
                    <span className="material-symbols-outlined text-sm">edit</span>
                </button>
            </div>
            {children}
        </div>
    );
};

export default InfoSection;
