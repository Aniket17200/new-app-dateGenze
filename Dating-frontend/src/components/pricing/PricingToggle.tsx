import React from 'react';

interface PricingToggleProps {
    billingCycle: 'monthly' | 'yearly';
    setBillingCycle: (cycle: 'monthly' | 'yearly') => void;
}

const PricingToggle: React.FC<PricingToggleProps> = ({ billingCycle, setBillingCycle }) => {
    return (
        <div className="mt-4 inline-flex items-center p-1.5 rounded-full bg-white border border-[#e5e7eb] shadow-sm">
            <label className={`cursor-pointer relative z-10 px-6 py-2.5 rounded-full transition-all duration-300 ${billingCycle === 'monthly' ? 'bg-[#111318] text-white' : 'text-[#616f89] hover:text-[#111318]'}`}>
                <span className="text-sm font-bold">Monthly</span>
                <input
                    checked={billingCycle === 'monthly'}
                    className="hidden"
                    type="radio"
                    onChange={() => setBillingCycle('monthly')}
                />
            </label>
            <label className={`cursor-pointer relative z-10 px-6 py-2.5 rounded-full transition-all duration-300 ${billingCycle === 'yearly' ? 'bg-[#111318] text-white' : 'text-[#616f89] hover:text-[#111318]'}`}>
                <span className="text-sm font-bold flex items-center gap-2">
                    Yearly
                    <span className="bg-accent-red/10 text-accent-red text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold border border-accent-red/20">Save 30%</span>
                </span>
                <input
                    checked={billingCycle === 'yearly'}
                    className="hidden"
                    type="radio"
                    onChange={() => setBillingCycle('yearly')}
                />
            </label>
        </div>
    );
};

export default PricingToggle;
