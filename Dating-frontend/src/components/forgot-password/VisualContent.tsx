

const VisualContent = () => {
    return (
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-blue-100 to-red-50 dark:from-blue-900/20 dark:to-red-900/20 rounded-full blur-3xl -z-10 opacity-60"></div>

            <div className="relative w-full aspect-square max-w-[500px] animate-float">
                <div className="w-full h-full rounded-[3rem] bg-gradient-to-br from-[#f0f2f4] to-white dark:from-[#1e293b] dark:to-[#101622] shadow-floating flex items-center justify-center overflow-hidden border border-white/50 dark:border-white/5 relative">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>

                    {/* Main Image */}
                    <div
                        className="relative z-10 w-[80%] h-[80%] bg-contain bg-center bg-no-repeat drop-shadow-2xl"
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDIVHC-YjIqTt1TUFGNs3o0tWNPAETygsNFMHOZRC1tbqHIiviQdzgLoAiWniu3dYvyvvWKfWmlYmCrDq0Q1GRDicDmwUuY0SGK5uW4POu3ozQl6_iN9nMh2VMzX1MlqCZ4zDdyz0HZ68tzMVS2HF5rrlh4Qmqkhzb06ufU8NrkV-rhjesC4bXK0hIks3wwvX31zM8XgYpksdVFdBg-92zj7YvYnEHJf89xbGVcf0bL6dALzkLatI-o3kvL5_S3MoJGS6OqYoCVv4Y')" }}
                    ></div>

                    {/* Floating Badges */}
                    <div className="absolute top-10 right-10 bg-white dark:bg-[#2a3447] p-4 rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                        <span className="material-symbols-outlined text-accent-red text-3xl">favorite</span>
                    </div>

                    <div className="absolute bottom-16 left-8 bg-white dark:bg-[#2a3447] px-5 py-3 rounded-full shadow-lg flex items-center gap-2 transform -rotate-6">
                        <div className="size-3 rounded-full bg-green-500"></div>
                        <span className="text-xs font-bold text-gray-800 dark:text-white">Secure</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VisualContent;
