import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    return (
        <header className="relative z-10 flex items-center justify-between px-6 py-4 lg:px-12 w-full max-w-7xl mx-auto">
            <div onClick={() => navigate(-1)} className="flex items-center gap-2 cursor-pointer group">
                <div className="flex items-center justify-center size-10 rounded-full bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 text-primary transition-transform group-hover:scale-105">
                    <span className="material-symbols-outlined text-2xl">arrow_back</span>
                </div>
                <span className="hidden sm:block text-slate-900 dark:text-white font-medium text-sm group-hover:text-primary transition-colors">Back</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="size-8 text-primary flex items-center justify-center bg-primary/10 rounded-full">
                    <span className="material-symbols-outlined fill-1">favorite</span>
                </div>
                <h2 className="text-slate-900 dark:text-white text-xl font-bold tracking-tight">LoveLink</h2>
            </div>
            <div className="w-10 sm:w-auto"></div>
        </header>
    );
};
export default Header;
