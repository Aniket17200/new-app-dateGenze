

const Footer = () => {
    return (
        <footer className="mt-auto pt-20 pb-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-[#f0f2f4] dark:border-[#1e293b] pt-8">
                <p className="text-[#9ca3af] text-sm font-medium">© 2024 Gen Z Dating App.</p>
                <div className="flex gap-8">
                    {['Privacy', 'Terms', 'Support'].map((item) => (
                        <a key={item} href="#" className="text-[#616f89] dark:text-gray-400 hover:text-primary text-sm font-medium transition-colors">
                            {item}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
