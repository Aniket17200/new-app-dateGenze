import React from 'react';

const ContactInfo: React.FC = () => {
    return (
        <div className="flex flex-col gap-8 text-center lg:text-left">
            <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-white/10 border border-gray-200 dark:border-gray-700 shadow-sm w-fit mx-auto lg:mx-0">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Online Support</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-[1.1] text-[#111318] dark:text-white">
                    Let's <span className="text-gradient">Chat.</span>
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                    Whether you found a bug 🐛 or just found 'The One' 💍 and want to tell us, we're all ears. Slide into our inbox below.
                </p>
            </div>

            {/* Support Cards */}
            <div className="grid sm:grid-cols-2 gap-4 w-full">
                <div className="group p-6 bg-white dark:bg-gray-800 rounded-[2rem] shadow-soft hover:shadow-3d transition-all duration-300 border border-gray-100 dark:border-gray-700 cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-primary text-2xl">support_agent</span>
                    </div>
                    <h3 className="font-bold text-lg mb-1 dark:text-white">General Support</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Response in ~24hrs</p>
                </div>
                <div className="group p-6 bg-white dark:bg-gray-800 rounded-[2rem] shadow-soft hover:shadow-3d transition-all duration-300 border border-gray-100 dark:border-gray-700 cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-accent-red text-2xl">shield</span>
                    </div>
                    <h3 className="font-bold text-lg mb-1 dark:text-white">Safety Center</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Urgent reports</p>
                </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4">
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Follow our vibes:</p>
                <div className="flex gap-3">
                    {['instagram', 'twitter'].map((social, idx) => (
                        <a key={idx} className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 shadow-md flex items-center justify-center hover:-translate-y-1 transition-transform text-[#111318] dark:text-white" href="#">
                            {/* Simplified SVGs for brevity - replace with actual SVGs or Icons */}
                            <span className="material-symbols-outlined text-sm">public</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ContactInfo;
