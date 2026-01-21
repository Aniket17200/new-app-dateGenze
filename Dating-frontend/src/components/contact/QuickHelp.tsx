import React from 'react';

const QuickHelp: React.FC = () => {
    const links = [
        "Forgot Password?",
        "Cancel Premium",
        "Community Guidelines"
    ];

    return (
        <div className="mt-16 w-full max-w-[960px] flex flex-wrap justify-center gap-3">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 self-center mr-2">Quick help:</span>
            {links.map((link, idx) => (
                <a key={idx} className="px-5 py-2 bg-white dark:bg-gray-800 rounded-full text-sm font-semibold text-gray-700 dark:text-gray-300 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-primary/50 hover:text-primary transition-colors" href="#">
                    {link}
                </a>
            ))}
        </div>
    );
};

export default QuickHelp;
