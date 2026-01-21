import React from 'react';

const VisualSide = () => {
    return (
        <div className="hidden lg:flex lg:w-1/2 relative bg-[#edf2fe] dark:bg-[#1a2233] items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
            <div className="relative z-10 p-12 max-w-xl text-center">
                <div className="mb-8 relative group cursor-pointer perspective-1000">
                    <div
                        className="w-full aspect-square max-w-[500px] mx-auto bg-contain bg-center bg-no-repeat transition-transform duration-700 ease-out transform group-hover:scale-105"
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCrev7X3j2uxMiiAgKt2QCMFfd4RyUs39i_MQNGYMb-_QG7yuzLaESDa67k3fyMjKTnIkPEd3R90x5blzFetgYI1EG-27fNE7vjzmzbh2sLRElxCTX32UdMwiKaWxwe9lITrEdZr2dKNMxir8iUJE8QwYsMuWUrXgqEsIZtDMAk53MXQpyElwLdN9gmGKZnf1LBmly3KaPrpSQdGVL01BPn78y7KdXOQR-935tfTQVTiAH2oPNakvfyGC7EecY4vFc6ZcKeTp7TwOw')" }}
                    >
                    </div>
                </div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-[#111318] dark:text-white mb-4">
                    Find your <span className="text-primary">vibe</span>.
                </h1>
                <p className="text-lg text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                    Join the community where genuine connections happen.
                    Classic romance meets modern matching.
                </p>
            </div>
            <div className="absolute top-20 left-20 w-16 h-16 rounded-full bg-gradient-to-br from-white to-slate-200 opacity-60 blur-xl animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-32 h-32 rounded-full bg-primary/20 blur-2xl"></div>
        </div>
    );
};

export default VisualSide;
