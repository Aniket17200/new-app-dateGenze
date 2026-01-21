import React from 'react';
import Sidebar from '../components/settings/Sidebar';
import SettingsNav from '../components/settings/SettingsNav';
import CurrentPlanCard from '../components/subscription/CurrentPlanCard';
import PlanTierCard from '../components/subscription/PlanTierCard';
import BillingSection from '../components/subscription/BillingSection';
import { useSubscription } from '../hooks/useSubscription';

const SubscriptionPage: React.FC = () => {
    const { currentPlan, billingHistory, paymentMethods, changePlan } = useSubscription();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white h-screen overflow-hidden flex selection:bg-primary/20">
            <Sidebar />

            <main className="flex-1 flex flex-col relative h-full overflow-hidden bg-background-light dark:bg-background-dark">
                {/* Background Blobs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute -top-[20%] right-[10%] w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-70"></div>
                    <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-pink-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-60"></div>
                </div>

                {/* Header */}
                <div className="flex flex-col w-full z-10 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 sticky top-0">
                    <header className="flex items-center justify-between px-6 py-5 lg:px-10">
                        <div className="flex flex-col gap-0.5">
                            <div className="flex items-center gap-3">
                                <button className="xl:hidden p-2 -ml-2 text-gray-600 dark:text-gray-300">
                                    <span className="material-symbols-outlined">menu</span>
                                </button>
                                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Subscription</h2>
                            </div>
                            <p className="text-sm text-gray-500 font-medium hidden md:block">Manage your plan, billing, and payment methods.</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary hover:border-primary/50 transition-all shadow-sm text-sm font-bold">
                                <span className="material-symbols-outlined text-sm">help</span>
                                Support
                            </button>
                            <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>
                            <button className="size-11 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary hover:border-primary/30 transition-all shadow-sm hover:shadow-md">
                                <span className="material-symbols-outlined">notifications</span>
                            </button>
                        </div>
                    </header>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto no-scrollbar p-6 lg:p-10 relative z-0">
                    <div className="max-w-[1200px] mx-auto pb-20">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                            {/* Left Nav */}
                            <div className="lg:col-span-3">
                                <SettingsNav />
                            </div>

                            {/* Main Content */}
                            <div className="lg:col-span-9 flex flex-col gap-8">
                                <CurrentPlanCard />

                                {/* Plans Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <PlanTierCard
                                        title="Basic"
                                        price="Free"
                                        subtitle="The essentials to start."
                                        features={['Create a profile', 'Limited daily likes']}
                                        isCurrent={currentPlan === 'free'}
                                        onAction={() => changePlan('free')}
                                    />
                                    <PlanTierCard
                                        title="Spark Gold"
                                        price="$14.99"
                                        subtitle="Boost your visibility."
                                        colorTheme="gold"
                                        features={['Unlimited Likes', 'See who likes you', '5 Super Likes/week']}
                                        isCurrent={currentPlan === 'gold'}
                                        onAction={() => changePlan('gold')}
                                    />
                                    <PlanTierCard
                                        title="Spark Platinum"
                                        price="$29.99"
                                        subtitle="Total control & access."
                                        colorTheme="platinum"
                                        isPopular
                                        features={['Everything in Gold', 'Priority Likes', 'Message before matching', 'See sent likes']}
                                        isCurrent={currentPlan === 'platinum'}
                                        onAction={() => changePlan('platinum')}
                                    />
                                </div>

                                <BillingSection
                                    billingHistory={billingHistory}
                                    paymentMethods={paymentMethods}
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SubscriptionPage;
