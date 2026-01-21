import React from 'react';
import { useNavigate } from 'react-router-dom';

const CTASection: React.FC = () => {
    const navigate = useNavigate();

    return (
        <section className="py-24 px-6 bg-white dark:bg-background-dark">
            <div className="max-w-[900px] mx-auto relative">
                <div className="clay-card rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent-red/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                    <div className="relative z-10 flex flex-col items-center gap-8">
                        <div className="size-20 rounded-full bg-surface-light dark:bg-white/10 flex items-center justify-center mb-4">
                            <span className="material-symbols-outlined text-5xl text-primary">favorite</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-[#111318] dark:text-white tracking-tight">
                            Start Your Story
                        </h2>
                        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-md">
                            Join a community that prioritizes respect, safety, and real connection. Your next great conversation is waiting.
                        </p>
                        <button onClick={() => navigate('/pricing')} className="h-16 px-10 rounded-full bg-primary text-white text-lg font-bold shadow-lg hover:shadow-primary/50 hover:scale-105 transition-all flex items-center gap-3">
                            Join Heartbeat
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
