import React from 'react';

const ComparisonTable: React.FC = () => {
    const features = [
        { name: "Likes per day", free: "5 Likes", gold: "Unlimited", plat: "Unlimited" },
        { name: "See who likes you", free: false, gold: true, plat: true },
        { name: "Rewind last swipe", free: false, gold: true, plat: true },
        { name: "Travel Mode", free: false, gold: false, plat: true },
    ];

    const renderValue = (val: string | boolean, colorClass: string) => {
        if (typeof val === 'string') return <span className={colorClass}>{val}</span>;
        return val ?
            <span className={`material-symbols-outlined ${colorClass}`}>check_circle</span> :
            <span className="material-symbols-outlined text-gray-300">remove</span>;
    };

    return (
        <div className="w-full max-w-4xl bg-white rounded-[2rem] border border-[#e5e7eb] p-6 md:p-10 shadow-sm mb-16">
            {/* Header */}
            <div className="grid grid-cols-4 gap-4 pb-4 border-b border-[#f0f2f4] text-sm font-bold text-[#616f89]">
                <div className="col-span-1">Feature</div>
                <div className="col-span-1 text-center hidden md:block">Free</div>
                <div className="col-span-1 text-center text-primary hidden md:block">Gold</div>
                <div className="col-span-1 text-center text-accent-red hidden md:block">Platinum</div>
            </div>

            {/* Rows */}
            <div className="flex flex-col gap-0 text-sm">
                {features.map((feat, idx) => (
                    <div key={idx} className="grid grid-cols-1 md:grid-cols-4 gap-4 py-4 border-b border-[#f0f2f4] items-center hover:bg-slate-50 transition-colors rounded-lg px-2">
                        <div className="col-span-1 font-bold text-[#111318]">{feat.name}</div>

                        <div className="col-span-1 text-center flex justify-between md:justify-center px-4 md:px-0">
                            <span className="md:hidden text-gray-500">Free:</span>
                            {renderValue(feat.free, "text-gray-600")}
                        </div>

                        <div className="col-span-1 text-center flex justify-between md:justify-center px-4 md:px-0 font-bold">
                            <span className="md:hidden text-gray-500">Gold:</span>
                            {renderValue(feat.gold, "text-primary")}
                        </div>

                        <div className="col-span-1 text-center flex justify-between md:justify-center px-4 md:px-0 font-bold">
                            <span className="md:hidden text-gray-500">Plat:</span>
                            {renderValue(feat.plat, "text-accent-red")}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 flex justify-center">
                <button className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    View all features <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
            </div>
        </div>
    );
};

export default ComparisonTable;
