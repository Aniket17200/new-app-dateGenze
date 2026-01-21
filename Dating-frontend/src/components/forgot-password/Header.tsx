import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="flex items-center justify-between whitespace-nowrap px-6 py-5 lg:px-40 z-20">
            <div className="flex items-center gap-3">
                <div className="size-10 bg-gradient-to-br from-primary to-accent-red rounded-full flex items-center justify-center text-white shadow-lg">
                    <span className="material-symbols-outlined text-[24px]">favorite</span>
                </div>
                <h2 className="text-[#111318] dark:text-white text-2xl font-extrabold tracking-tight">DatingApp</h2>
            </div>
            <div className="flex items-center gap-4">
                <button className="hidden sm:flex text-[#616f89] dark:text-gray-400 hover:text-primary font-bold text-sm transition-colors">
                    Need Help?
                </button>
                <Link to="/login" className="flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary/10 hover:bg-primary/20 text-primary dark:text-blue-400 text-sm font-bold transition-all duration-300">
                    <span className="truncate">Log In</span>
                </Link>
            </div>
        </header>
    );
};

export default Header;
