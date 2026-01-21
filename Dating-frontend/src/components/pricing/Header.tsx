import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

const Header: React.FC = () => {
    const navigate = useNavigate();

    return (
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f2f4]/80 bg-white/90 backdrop-blur-md px-6 py-4 lg:px-12">
            <Link to="/" className="flex items-center gap-3 cursor-pointer">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/30">
                    <span className="material-symbols-outlined text-[24px]">favorite</span>
                </div>
                <h2 className="text-[#111318] text-xl font-bold leading-tight tracking-[-0.015em]">VibeCheck</h2>
            </Link>

            <nav className="hidden md:flex flex-1 justify-center gap-8">
                <Link className="text-sm font-bold text-[#616f89] hover:text-primary transition-colors" to="/">Explore</Link>
                <Link className="text-sm font-bold text-[#616f89] hover:text-primary transition-colors" to="/">Matches</Link>
                <Link className="text-sm font-bold text-[#616f89] hover:text-primary transition-colors" to="/contact">Chat</Link>
                <Link className="text-sm font-bold text-primary transition-colors" to="/pricing">Premium</Link>
            </nav>

            <div className="flex items-center gap-4">
                <Button onClick={() => navigate('/otp')} variant="ghost" className="hidden md:flex">Log In</Button>
                <Button onClick={() => navigate('/pricing')} variant="primary">Sign Up</Button>
            </div>
        </header>
    );
};

export default Header;
