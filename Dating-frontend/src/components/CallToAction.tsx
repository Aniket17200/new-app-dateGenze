import React from 'react';
import { useNavigate } from 'react-router-dom';

const CallToAction: React.FC = () => {
    const navigate = useNavigate();

    return (
        <section className="py-24 px-4 bg-white">
            <div className="max-w-4xl mx-auto bg-primary rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
                {/* Decorative Circles */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent opacity-30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

                <div className="relative z-10">
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
                        Ready to meet your <br />
                        <span className="text-white/90">Main Character?</span>
                    </h2>
                    <p className="text-blue-100 text-lg mb-10 max-w-lg mx-auto">
                        Join thousands of others finding their person today. It's free, it's fun, and it's waiting for you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button onClick={() => navigate('/pricing')} className="flex items-center justify-center rounded-full h-14 px-10 bg-white text-primary text-lg font-bold hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                            Join Now - It's Free
                        </button>
                        <button onClick={() => navigate('/pricing')} className="flex items-center justify-center rounded-full h-14 px-10 bg-transparent border-2 border-white/30 text-white text-lg font-bold hover:bg-white/10 transition-all">
                            Download App
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
