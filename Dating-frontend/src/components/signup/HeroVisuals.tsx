

const HeroVisuals = () => {
    return (
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative">
            {/* Decorative background blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-100 to-red-50 dark:from-blue-900/20 dark:to-red-900/10 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

            {/* Main Image Card */}
            <div className="relative w-full max-w-[500px] aspect-[4/5] lg:aspect-square rounded-[3rem] overflow-hidden shadow-3d rotate-[-2deg] hover:rotate-0 transition-transform duration-700 ease-out border-8 border-white dark:border-gray-800">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform hover:scale-105 duration-1000"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542596594-649edbc13630?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")' }}
                ></div>

                {/* Overlay Text */}
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 via-black/30 to-transparent">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="flex -space-x-3">
                            {[17, 18, 19].map((id) => (
                                <div key={id} className="size-8 rounded-full border-2 border-white bg-gray-200 bg-cover bg-center" style={{ backgroundImage: `url("https://randomuser.me/api/portraits/thumb/men/${id}.jpg")` }}></div>
                            ))}
                        </div>
                        <span className="text-white text-xs font-bold drop-shadow-md">+ 25 friends joined</span>
                    </div>
                    <p className="text-white text-xl font-bold leading-tight drop-shadow-md">
                        Find your perfect match today.
                    </p>
                </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 lg:-right-12 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl animate-[bounce_3s_infinite] hidden sm:block">
                <span className="material-symbols-outlined text-secondary-red text-4xl">favorite</span>
            </div>
            <div className="absolute bottom-20 -left-6 lg:-left-12 bg-white dark:bg-gray-800 px-5 py-3 rounded-full shadow-xl flex items-center gap-3 hidden sm:flex">
                <div className="size-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[#111318] dark:text-white font-bold text-sm">5k+ Online Now</span>
            </div>
        </div>
    );
};

export default HeroVisuals;
