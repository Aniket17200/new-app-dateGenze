import React from 'react';

const BackgroundElements: React.FC = () => {
    return (
        <>
            <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10 floating-element" style={{ animationDelay: '0s' }}></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-red/5 rounded-full blur-3xl -z-10 floating-element" style={{ animationDelay: '2s' }}></div>

            {/* Floating Chat Icon */}
            <div className="hidden lg:block absolute top-1/4 right-20 w-24 h-24 bg-gradient-to-br from-white to-blue-100 rounded-full shadow-xl z-0 floating-element border border-white/60 flex items-center justify-center rotate-12" style={{ animationDelay: '1s' }}>
                <span className="material-symbols-outlined text-4xl text-primary">chat_bubble</span>
            </div>

            {/* Floating Heart Icon */}
            <div className="hidden lg:block absolute bottom-1/4 left-20 w-16 h-16 bg-gradient-to-br from-accent-red to-pink-500 rounded-full shadow-lg z-0 floating-element flex items-center justify-center -rotate-12" style={{ animationDelay: '3s' }}>
                <span className="material-symbols-outlined text-2xl text-white">favorite</span>
            </div>
        </>
    );
};

export default BackgroundElements;
