import React from 'react';
import { useNavigate } from 'react-router-dom';

const SignupNavbar = () => {
    const navigate = useNavigate();
    return (
        <header className="w-full absolute top-0 z-50">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6">
                <nav className="flex items-center justify-between">
                    <div onClick={() => navigate('/')} className="flex items-center gap-2 group cursor-pointer">
                        <div className="size-10 bg-gradient-to-br from-primary to-[#5b8def] rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                            <span className="material-symbols-outlined text-2xl">favorite</span>
                        </div>
                        <span className="text-[#111318] dark:text-white text-xl font-extrabold tracking-tight">
                            DatingApp
                        </span>
                    </div>
                    <div className="hidden sm:flex items-center gap-6">
                        <a href="#" className="text-[#111318] dark:text-gray-300 font-medium hover:text-primary transition-colors text-sm">
                            Already a member?
                        </a>
                        <button onClick={() => navigate('/login')} className="bg-white dark:bg-white/10 text-[#111318] dark:text-white px-6 py-2.5 rounded-full text-sm font-bold border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-white/20 transition-all shadow-sm">
                            Log in
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default SignupNavbar;
