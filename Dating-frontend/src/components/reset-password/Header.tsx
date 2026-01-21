
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="relative z-50 flex items-center justify-between whitespace-nowrap px-6 lg:px-20 py-5 w-full max-w-[1440px] mx-auto">
            <div className="flex items-center gap-3">
                <div className="size-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white shadow-lg">
                    <span className="material-symbols-outlined text-[24px]">favorite</span>
                </div>
                <h2 className="text-[#111318] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">
                    LoveLink
                </h2>
            </div>
            <Link to="/login" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-11 px-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-900 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] shadow-sm">
                <span className="truncate">Log In</span>
            </Link>
        </header>
    );
};

export default Header;
