import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
    const navigate = useNavigate();

    return (
        <header className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl opacity-50 -z-10 translate-x-1/3 -translate-y-1/4"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-50 rounded-full blur-3xl opacity-50 -z-10 -translate-x-1/4 translate-y-1/4"></div>

            <div className="px-4 md:px-10 max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-12 items-center">

                    {/* Text Content */}
                    <div className="flex-1 flex flex-col gap-6 text-center lg:text-left z-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-100 shadow-sm w-fit mx-auto lg:mx-0">
                            <span className="material-symbols-outlined text-accent text-lg font-variation-FILL">bolt</span>
                            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">The #1 Dating App for Gen Z</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                            Find Your <br />
                            <span className="text-gradient">Main Character</span> <br />
                            Energy
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed">
                            No awkward intros. No ghosting. Just vibes. The dating app built for real connections and zero cringe.
                        </p>

                        <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                            <button onClick={() => navigate('/pricing')} className="flex items-center justify-center rounded-full h-14 px-8 bg-primary hover:bg-blue-700 text-white text-lg font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                                Join the Community
                            </button>
                            <button onClick={() => navigate('/about')} className="flex items-center justify-center rounded-full h-14 px-8 bg-white border border-gray-200 text-[#111318] text-lg font-bold hover:bg-gray-50 hover:border-gray-300 transition-all">
                                <span className="material-symbols-outlined mr-2">play_circle</span>
                                See How It Works
                            </button>
                        </div>

                        <div className="flex items-center justify-center lg:justify-start gap-4 pt-6 text-sm text-gray-500 font-medium">
                            <div className="flex -space-x-3">
                                {[0, 1, 2].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 bg-cover bg-center" style={{ backgroundImage: `url('https://randomuser.me/api/portraits/thumb/men/${i + 10}.jpg')` }}></div>
                                ))}
                                <div className="w-10 h-10 rounded-full border-2 border-white bg-primary text-white flex items-center justify-center text-xs font-bold">+2k</div>
                            </div>
                            <p>Joined today</p>
                        </div>
                    </div>

                    {/* Hero Visual / 3D Elements */}
                    <div className="flex-1 w-full relative h-[400px] md:h-[500px] flex items-center justify-center">
                        {/* Abstract Card 1 */}
                        <div className="absolute top-10 left-10 md:left-20 z-10 animate-float bg-white p-4 rounded-2xl shadow-soft w-[180px] rotate-[-6deg]">
                            <div className="aspect-[4/5] w-full rounded-xl bg-gray-100 bg-cover bg-center relative overflow-hidden" style={{ backgroundImage: "url('https://randomuser.me/api/portraits/women/44.jpg')" }}>
                                <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-primary">
                                    98% Match
                                </div>
                            </div>
                            <div className="mt-3 flex justify-between items-center">
                                <div className="h-2 w-16 bg-gray-200 rounded-full"></div>
                                <span className="material-symbols-outlined text-accent font-variation-FILL text-xl">favorite</span>
                            </div>
                        </div>

                        {/* Abstract Card 2 */}
                        <div className="absolute bottom-10 right-10 md:right-20 z-20 animate-float-delayed bg-white p-4 rounded-2xl shadow-soft w-[180px] rotate-[6deg]">
                            <div className="aspect-[4/5] w-full rounded-xl bg-gray-100 bg-cover bg-center relative overflow-hidden" style={{ backgroundImage: "url('https://randomuser.me/api/portraits/men/32.jpg')" }}>
                                <div className="absolute top-2 right-2 bg-accent text-white p-1 rounded-full">
                                    <span className="material-symbols-outlined text-sm block">music_note</span>
                                </div>
                            </div>
                            <div className="mt-3 flex justify-between items-center">
                                <div className="h-2 w-16 bg-gray-200 rounded-full"></div>
                                <span className="material-symbols-outlined text-primary font-variation-FILL text-xl">thumb_up</span>
                            </div>
                        </div>

                        {/* Floating Icons */}
                        <div className="absolute top-0 right-10 md:right-0 animate-bounce duration-[3000ms]">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary to-blue-400 rounded-2xl rotate-12 flex items-center justify-center shadow-lg text-white">
                                <span className="material-symbols-outlined text-3xl">forum</span>
                            </div>
                        </div>
                        <div className="absolute bottom-20 left-0 md:left-10 animate-bounce duration-[4000ms]">
                            <div className="w-14 h-14 bg-gradient-to-br from-accent to-red-400 rounded-full flex items-center justify-center shadow-lg text-white">
                                <span className="material-symbols-outlined text-3xl font-variation-FILL">favorite</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Hero;
