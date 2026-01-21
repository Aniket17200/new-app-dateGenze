import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 lg:px-12">
            <div className="flex items-center gap-3">
                <div className="size-10 bg-primary rounded-full flex items-center justify-center text-white shadow-glow">
                    <span className="material-symbols-outlined text-[24px]">favorite</span>
                </div>
                <h2 className="text-[#111318] dark:text-white text-2xl font-extrabold tracking-tight">MatchZ</h2>
            </div>
            <div className="hidden md:flex items-center gap-8">
                <Link className="text-[#111318] dark:text-white text-sm font-semibold hover:text-primary transition-colors" to="/">Home</Link>
                <Link className="text-[#111318] dark:text-white text-sm font-semibold hover:text-primary transition-colors" to="/about">About</Link>
                <Link className="text-[#111318] dark:text-white text-sm font-semibold hover:text-primary transition-colors" to="/contact">Contact</Link>
            </div>
            <div className="md:hidden">
                <span className="material-symbols-outlined text-2xl cursor-pointer text-[#111318] dark:text-white">menu</span>
            </div>
        </header>
    );
};

export default Header;
