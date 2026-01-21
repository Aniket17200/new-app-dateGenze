import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import PricingCard, { type Plan } from '../components/pricing/PricingCard';
import PricingToggle from '../components/pricing/PricingToggle';
import ComparisonTable from '../components/pricing/ComparisonTable';
import SocialTicker from '../components/pricing/SocialTicker';

const plansData: Plan[] = [
    {
        id: 'basic',
        name: 'The Basics',
        basePrice: 0,
        description: 'Perfect for getting your feet wet in the dating pool.',
        features: ['Browse profiles', 'Send 5 likes/day', 'Standard support'],
        icon: 'person',
        iconColor: 'text-primary',
        variant: 'basic'
    },
    {
        id: 'gold',
        name: 'Main Character',
        basePrice: 19.99,
        description: 'Take control and be seen by everyone who matters.',
        features: ['Unlimited likes', 'See who likes you', '5 Super DMs/week', 'No ads'],
        icon: 'star',
        iconColor: 'text-white',
        variant: 'gold'
    },
    {
        id: 'platinum',
        name: 'The Influencer',
        basePrice: 39.99,
        description: 'Maximum exposure and exclusive travel features.',
        features: ['Everything in Gold', 'Priority placement', 'Travel mode', 'Incognito browsing'],
        icon: 'diamond',
        iconColor: 'text-accent-red',
        variant: 'platinum'
    }
];

const Price: React.FC = () => {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

    return (
        <div className="bg-background-light dark:bg-background-dark font-display antialiased overflow-x-hidden min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 flex flex-col items-center w-full max-w-[1280px] mx-auto px-4 py-8 lg:px-8">

                {/* Page Heading & Toggle */}
                <div className="w-full flex flex-col items-center text-center gap-6 py-8 relative">
                    <div className="absolute top-0 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute bottom-0 right-10 w-40 h-40 bg-accent-red/10 rounded-full blur-3xl -z-10"></div>

                    <div className="flex flex-col gap-2 max-w-2xl">
                        <h1 className="text-[#111318] text-5xl md:text-6xl font-black leading-tight tracking-[-0.033em]">
                            Choose your <span className="gradient-text">vibe</span> ✨
                        </h1>
                        <p className="text-[#616f89] text-lg font-medium leading-relaxed">
                            Unlock the full potential of your love life. Level up your dating game with our premium tiers.
                        </p>
                    </div>

                    <PricingToggle billingCycle={billingCycle} setBillingCycle={setBillingCycle} />
                </div>

                {/* Pricing Cards Grid */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 py-8 items-start">
                    {plansData.map(plan => (
                        <PricingCard key={plan.id} plan={plan} billingCycle={billingCycle} />
                    ))}
                </div>

                {/* Detailed Comparison Header */}
                <div className="w-full max-w-4xl mt-16 mb-8">
                    <h2 className="text-[#111318] text-2xl font-bold leading-tight text-center">Full Feature Comparison</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent-red mx-auto mt-4 rounded-full"></div>
                </div>

                <ComparisonTable />

                <SocialTicker />

                {/* FAQ Teaser */}
                <div className="py-16 text-center">
                    <p className="text-[#616f89] mb-4 font-medium">Still have questions?</p>
                    <div className="flex gap-4 justify-center">
                        <a className="text-[#111318] font-bold underline decoration-primary decoration-2 underline-offset-4 hover:text-primary transition-colors" href="#">Help Center</a>
                        <span className="text-gray-300">|</span>
                        <a className="text-[#111318] font-bold underline decoration-primary decoration-2 underline-offset-4 hover:text-primary transition-colors" href="#">Contact Support</a>
                    </div>
                </div>

            </main>

            <footer className="border-t border-[#f0f2f4] py-8 bg-white">
                <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2 text-[#616f89] text-sm">
                        <span className="material-symbols-outlined text-lg">lock</span>
                        Secure SSL Payment
                    </div>
                    <div className="text-sm text-[#616f89]">
                        © 2026 VibeCheck Inc.
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Price;
