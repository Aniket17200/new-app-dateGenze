import React from 'react';
import { useNavigate } from 'react-router-dom';

const AboutHero: React.FC = () => {
    const navigate = useNavigate();

    return (
        <header className="relative w-full overflow-hidden pt-12 pb-20 lg:pt-24 lg:pb-32 px-6">
            {/* Background Blobs */}
            <div className="absolute top-0 right-0 -z-10 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/4 rounded-full bg-primary/10 blur-[120px]"></div>
            <div className="absolute bottom-0 left-0 -z-10 h-[500px] w-[500px] -translate-x-1/3 translate-y-1/4 rounded-full bg-accent-red/10 blur-[100px]"></div>

            <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="flex flex-col gap-8 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light dark:bg-white/5 border border-primary/20 w-fit mx-auto lg:mx-0">
                        <span className="size-2 rounded-full bg-accent-red animate-pulse"></span>
                        <span className="text-xs font-bold uppercase tracking-wider text-primary dark:text-blue-300">Our Story</span>
                    </div>
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                        Authenticity over <br />
                        <span className="text-gradient">Algorithms.</span>
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 font-medium leading-relaxed max-w-lg mx-auto lg:mx-0">
                        We're a team of Gen Z dreamers tired of surface-level swiping. We built Heartbeat to bring genuine human connection back to digital dating, focusing on who you are, not just your best selfie.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                        <button onClick={() => navigate('/pricing')} className="h-14 px-8 rounded-full bg-[#111318] dark:bg-white text-white dark:text-[#111318] text-base font-bold shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-3 justify-center">
                            Download the App
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                </div>

                {/* Right 3D Visual */}
                <div className="relative w-full aspect-square max-w-[500px] mx-auto">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent-red/20 rounded-full blur-3xl"></div>
                    <div className="relative z-10 w-full h-full rounded-[3rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700 ease-out clay-card p-2">
                        <div className="w-full h-full rounded-[2.5rem] bg-gray-100 dark:bg-gray-800 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517466787929-bc90951d0974?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}>
                            <div className="absolute bottom-8 left-8 right-8 p-4 rounded-2xl bg-white/90 dark:bg-black/80 backdrop-blur-md shadow-lg border border-white/40 flex items-center gap-4">
                                <div className="size-12 rounded-full bg-gradient-to-br from-purple-500 to-primary p-[2px]">
                                    <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-primary">smart_toy</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-500 dark:text-gray-400">Match Insight</p>
                                    <p className="text-xl font-black text-[#111318] dark:text-white">Deep Compatibility</p>
                                </div>
                                <div className="ml-auto text-accent-red">
                                    <span className="material-symbols-outlined filled">favorite</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Decor Elements */}
                    <div className="absolute -top-6 -right-6 size-24 bg-white dark:bg-surface-dark rounded-2xl shadow-clay flex items-center justify-center rotate-12 z-20">
                        <span className="material-symbols-outlined text-4xl text-primary">bolt</span>
                    </div>
                    <div className="absolute -bottom-6 -left-6 size-20 bg-accent-red text-white rounded-full shadow-lg flex items-center justify-center -rotate-6 z-20">
                        <span className="text-xl font-black">Gen Z</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AboutHero;
