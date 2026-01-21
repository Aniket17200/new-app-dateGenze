import React from 'react';

const VisualSection: React.FC = () => {
    return (
        <div className="hidden lg:flex lg:flex-1 relative overflow-hidden bg-background-light dark:bg-background-dark items-center justify-center p-12">
            {/* Background Blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-200/50 dark:bg-blue-900/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-200/50 dark:bg-red-900/20 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3"></div>

            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#135bec 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

            {/* 3D Illustration Container */}
            <div className="relative w-full max-w-lg aspect-square">
                <div className="absolute inset-0 flex items-center justify-center animate-float">
                    {/* Main 3D Image */}
                    <div className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-soft-xl bg-gradient-to-br from-white/40 to-white/10 dark:from-white/10 dark:to-white/5 backdrop-blur-lg border border-white/50 dark:border-white/10 p-2">
                        <div className="w-full h-full rounded-[2.5rem] bg-slate-200 dark:bg-slate-700 overflow-hidden relative">
                            <img
                                alt="Abstract 3D rendering"
                                className="w-full h-full object-cover opacity-90 mix-blend-overlay"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtcN99fr90D6FhE9TGe7hfG8Pf2qAZI_SF2lDv9lHP_2KS0Ki877MmbuqXi3s2M7AtKtFkvHYbC12VY8vW3sWr8moDhxOWi5daFh3ls__-Rsvg1V2CxYmFLidfxLdgc0dmn3feaEauVWW_eMbJ7EOa9bDms5NRraivbz-DqVe8wFIy2XNpj7KFp6ILnk8JlxyjrmLSA8Cec9tu5YEEVCaYrt2F60YQ34zxraU9tylK_EfIqcy4e8hWaPcVFhwJKnndw5k6Nq5ikYg"
                            />
                            {/* Overlay Content */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                                <div className="w-20 h-20 bg-white rounded-3xl shadow-2xl flex items-center justify-center mb-6 rotate-[-10deg]">
                                    <span className="material-symbols-outlined text-4xl text-primary">lock_open</span>
                                </div>
                                <h3 className="text-3xl font-black text-white drop-shadow-md mb-2">Safe & Secure</h3>
                                <p className="text-white/90 font-medium drop-shadow-sm">Your privacy is our priority. Verified profiles only.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floating Decors */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-accent-red rounded-2xl rotate-12 shadow-lg flex items-center justify-center animate-bounce-slow" style={{ animationDelay: '1s' }}>
                    <span className="material-symbols-outlined text-white text-3xl">favorite</span>
                </div>
                <div className="absolute -bottom-8 left-12 w-14 h-14 bg-white dark:bg-slate-800 rounded-full shadow-xl flex items-center justify-center animate-bounce-slow" style={{ animationDelay: '0.5s' }}>
                    <span className="material-symbols-outlined text-primary text-2xl">verified_user</span>
                </div>
            </div>
        </div>
    );
};

export default VisualSection;
