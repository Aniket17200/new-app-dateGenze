

const VisualSide = () => {
    return (
        <div className="hidden md:flex flex-1 flex-col items-center justify-center text-center p-8">
            <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-full blur-2xl"></div>
                <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDFar44zgC_DNBq-fKtDPIqfVxL8jjFQz0gLjI76DUInuzpF0oUZ-YLWf8okjWNFIrYmFKguEX7foc5HqMPLiMnkL4kPc7h7uS4NQqw8ESnwovWCHRD-8bJH_DytH7kqmZSBIjfXwW3RQ95b8zDRqBkXx8xcsYDkxehkzLJjvx1kZKfngDaZRQEvmu94qdT1i42sJNQKMlXDNcgSDuj_nsvS-5c7XJF7MIt3wuk_zBgjW415Wvwcl9rlSN32I9sLj-4mcbHR4UlMw"
                    alt="3D floating lock"
                    className="floating-shape relative z-10 w-full h-full object-contain drop-shadow-2xl mix-blend-hard-light filter brightness-110 contrast-125 animate-[float_6s_ease-in-out_infinite]"
                />
            </div>
            <div className="mt-8 space-y-2">
                <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                    Secure Your Heart
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-lg">
                    Keep your dating life private and secure with our new enhanced protection.
                </p>
            </div>
        </div>
    );
};

export default VisualSide;
