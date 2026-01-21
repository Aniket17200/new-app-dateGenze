import React from 'react';

const FeaturesGrid: React.FC = () => {
    return (
        <section className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-[1100px] mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-[#111318] dark:text-white mb-6">Redefining The Game</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        We're not just another dating app. We're a movement towards healthier, more meaningful digital interactions. Here's how we're flipping the script.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="clay-card rounded-[2.5rem] p-8 flex flex-col gap-6 relative group hover:-translate-y-2 transition-transform duration-300">
                        <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-3xl">smart_toy</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-3 text-[#111318] dark:text-white">Smart Matching AI</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                                Our intelligent system goes beyond surface-level preferences. It learns from your interactions and values to introduce you to people you'll actually click with, not just tolerate.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 - Highlighted */}
                    <div className="clay-card rounded-[2.5rem] p-8 flex flex-col gap-6 relative group hover:-translate-y-2 transition-transform duration-300">
                        <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-3xl">smart_toy</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-3 text-[#111318] dark:text-white">Blind Dating Mode</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                                Personality takes the front seat. Engage in meaningful conversations before photos are revealed, ensuring connections are built on chemistry, humor, and shared values first.
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="clay-card rounded-[2.5rem] p-8 flex flex-col gap-6 relative group hover:-translate-y-2 transition-transform duration-300">
                        <div className="size-16 rounded-2xl bg-accent-red/10 flex items-center justify-center text-accent-red group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-3xl">sentiment_satisfied</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-3 text-[#111318] dark:text-white">Zero Pressure</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                                We've removed the gamification elements that make dating stressful. No streaks, no paywalls to see who likes you, just straightforward, honest tools to help you meet your person.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesGrid;
