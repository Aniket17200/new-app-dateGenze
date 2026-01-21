import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-background-light py-12 border-t border-gray-200">
            <div className="px-4 md:px-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-3xl text-primary font-variation-FILL">favorite</span>
                    <h2 className="text-[#111318] text-xl font-bold">DateGenZ</h2>
                </div>

                <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-gray-600">
                    <Link className="hover:text-primary transition-colors" to="/about">Privacy Policy</Link>
                    <Link className="hover:text-primary transition-colors" to="/about">Terms of Service</Link>
                    <Link className="hover:text-primary transition-colors" to="/contact">Safety Tips</Link>
                    <Link className="hover:text-primary transition-colors" to="/about">Careers</Link>
                </div>

                <div className="flex gap-4">
                    <a className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 hover:border-primary transition-colors text-gray-700 hover:text-primary" href="#">
                        <span className="material-symbols-outlined">public</span>
                    </a>
                    <a className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 hover:border-primary transition-colors text-gray-700 hover:text-primary" href="#">
                        <span className="material-symbols-outlined">alternate_email</span>
                    </a>
                </div>
            </div>
            <div className="text-center text-xs text-gray-400 mt-8">
                © 2024 DateGenZ. All rights reserved. Made with vibes.
            </div>
        </footer>
    );
};

export default Footer;
