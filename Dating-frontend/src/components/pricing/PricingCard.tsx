import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

export interface Plan {
    id: string;
    name: string;
    basePrice: number;
    description: string;
    features: string[];
    icon: string;
    iconColor: string;
    variant: 'basic' | 'gold' | 'platinum';
}

interface PricingCardProps {
    plan: Plan;
    billingCycle: 'monthly' | 'yearly';
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, billingCycle }) => {
    const navigate = useNavigate();

    // Logic: 30% discount if yearly
    const price = billingCycle === 'yearly' ? (plan.basePrice * 0.7).toFixed(2) : plan.basePrice;

    // Dynamic Styling based on variant
    const isGold = plan.variant === 'gold';
    const isPlatinum = plan.variant === 'platinum';

    const containerClasses = `
    group relative flex flex-col gap-6 rounded-[2rem] bg-white p-8 transition-all duration-300 top-0 hover:-top-2
    ${isGold ? 'border-2 border-primary shadow-soft-3d transform scale-100 lg:scale-105 z-10' : 'border border-[#e5e7eb] shadow-sm hover:shadow-card-hover'}
    ${isPlatinum ? 'hover:border-accent-red/30 overflow-hidden' : 'hover:border-primary/30'}
  `;

    return (
        <div className={containerClasses}>
            {isPlatinum && <div className="absolute inset-0 bg-gradient-to-b from-transparent to-red-50/30 pointer-events-none"></div>}

            {isGold && (
                <>
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-primary/40 tracking-wide uppercase flex items-center gap-1">
                        Most Popular <span className="material-symbols-outlined text-[14px]">favorite</span>
                    </div>
                    <div className="absolute -top-8 right-4 h-20 w-20 bg-gradient-to-br from-blue-400 to-primary rounded-2xl flex items-center justify-center -rotate-6 shadow-xl border-4 border-white floating-element">
                        <span className="material-symbols-outlined text-4xl text-white">star</span>
                    </div>
                </>
            )}

            {/* Floating Icon for Basic/Platinum */}
            {!isGold && (
                <div className={`absolute -top-6 right-6 h-16 w-16 bg-[#f0f4ff] rounded-2xl flex items-center justify-center ${isPlatinum ? 'rotate-3 bg-[#fff0f1]' : 'rotate-6'} shadow-sm border border-white floating-element-delayed`}>
                    <span className={`material-symbols-outlined text-3xl ${plan.iconColor}`}>{plan.icon}</span>
                </div>
            )}

            <div className="flex flex-col gap-2 relative z-10 pt-2">
                <h3 className={`${isGold ? 'text-primary' : isPlatinum ? 'text-accent-red' : 'text-[#616f89]'} text-sm font-bold uppercase tracking-widest`}>
                    {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 text-[#111318]">
                    <span className="text-5xl font-black tracking-[-0.033em]">${price}</span>
                    <span className="text-gray-400 text-lg font-bold">/mo</span>
                </div>
                <p className="text-[#616f89] text-sm mt-2">{plan.description}</p>
            </div>

            <div className="h-px w-full bg-gray-100 relative z-10"></div>

            <ul className="flex flex-col gap-4 flex-1 relative z-10">
                {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[#111318] text-sm font-medium">
                        {isGold ? (
                            <div className="bg-primary/10 rounded-full p-0.5"><span className="material-symbols-outlined text-primary text-[16px] block">check</span></div>
                        ) : (
                            <span className={`material-symbols-outlined text-[20px] shrink-0 ${isPlatinum ? 'text-accent-red' : 'text-primary'}`}>check_circle</span>
                        )}
                        {feature}
                    </li>
                ))}
            </ul>

            <Button
                onClick={() => navigate('/otp')}
                fullWidth
                variant={isGold ? 'primary' : isPlatinum ? 'platinum' : 'outline'}
                className="mt-auto relative z-10"
            >
                {isGold ? 'Go Gold' : isPlatinum ? 'Go Platinum' : 'Get Started'}
            </Button>
        </div>
    );
};

export default PricingCard;
