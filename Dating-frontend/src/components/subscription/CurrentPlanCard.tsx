import React from 'react';

const CurrentPlanCard = () => {
    return (
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary to-blue-600 text-white p-8 shadow-3d-hover">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <span className="material-symbols-outlined text-[12rem] -mr-8 -mt-8">diamond</span>
            </div>
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="flex flex-col gap-2">
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full w-fit border border-white/20">
                        <span className="material-symbols-outlined text-sm">verified</span>
                        <span className="text-xs font-bold uppercase tracking-wide">Current Plan</span>
                    </div>
                    <h3 className="text-4xl font-black tracking-tight mt-2">Spark Platinum</h3>
                    <p className="text-white/80 font-medium max-w-md">You've got the ultimate dating toolkit. Your plan renews on <span className="text-white font-bold">April 12, 2024</span>.</p>
                </div>
                <div className="flex flex-col gap-3 w-full md:w-auto">
                    <button className="bg-white text-primary px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-lg shadow-black/10 flex items-center justify-center gap-2">
                        Manage Plan
                    </button>
                    <div className="text-xs text-white/60 text-center font-medium">Auto-renewal active</div>
                </div>
            </div>
        </div>
    );
};

export default CurrentPlanCard;
