import React from 'react';

const CoreValues: React.FC = () => {
    const values = [
        { icon: "verified_user", color: "text-primary", title: "Safety First" },
        { icon: "diversity_1", color: "text-accent-red", title: "Inclusivity" },
        { icon: "psychology", color: "text-[#111318] dark:text-white", title: "Mental Health" },
        { icon: "favorite", color: "text-primary", title: "Real Love" },
    ];

    return (
        <section className="py-12 bg-surface-light dark:bg-white/5">
            <div className="max-w-[1280px] mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                    {values.map((val, idx) => (
                        <div key={idx} className="flex flex-col items-center justify-center p-6 bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 h-full text-center">
                            <span className={`material-symbols-outlined text-4xl mb-3 ${val.color}`}>{val.icon}</span>
                            <p className="text-lg font-bold text-[#111318] dark:text-white">{val.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CoreValues;
