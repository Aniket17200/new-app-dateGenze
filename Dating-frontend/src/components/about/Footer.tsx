import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-surface-light dark:bg-[#0b0f17] pt-20 pb-10 border-t border-gray-200 dark:border-white/5">
            <div className="max-w-[1280px] mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 mb-16">
                    <div className="col-span-2 lg:col-span-2 flex flex-col gap-6">
                        <div className="flex items-center gap-2 text-[#111318] dark:text-white">
                            <span className="material-symbols-outlined text-primary">favorite</span>
                            <h2 className="text-xl font-bold">Heartbeat</h2>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
                            The dating app designed for genuine connection. Built with intention for the modern world.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">Company</h4>
                        {['About Us'].map(item => (
                            <a key={item} className="text-sm text-gray-500 hover:text-primary transition-colors" href="#">{item}</a>
                        ))}
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">Product</h4>
                        {['Features'].map(item => (
                            <a key={item} className="text-sm text-gray-500 hover:text-primary transition-colors" href="#">{item}</a>
                        ))}
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">Support</h4>
                        {['Contact'].map(item => (
                            <a key={item} className="text-sm text-gray-500 hover:text-primary transition-colors" href="#">{item}</a>
                        ))}
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">Social</h4>
                        {['Linkedin'].map(item => (
                            <a key={item} className="text-sm text-gray-500 hover:text-primary transition-colors" href="#">{item}</a>
                        ))}
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-200 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-400">© 2024 Heartbeat Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" href="#">Privacy Policy</a>
                        <a className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
