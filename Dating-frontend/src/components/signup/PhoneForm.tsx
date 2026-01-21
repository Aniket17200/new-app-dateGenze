
import { usePhoneSignup } from '../../hooks/usePhoneSignup';

const PhoneForm = () => {
    const {
        phone,
        countryCode,
        isLoading,
        error,
        handlePhoneChange,
        handleSubmit
    } = usePhoneSignup();

    return (
        <div className="flex flex-col gap-8 max-w-[540px] mx-auto lg:mx-0 order-2 lg:order-1 relative z-10">
            {/* Headings */}
            <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-primary/10 rounded-full border border-blue-100 dark:border-primary/20 w-fit">
                    <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                    <span className="text-xs font-bold text-primary tracking-wide uppercase">
                        Join 1M+ Users
                    </span>
                </div>
                <h1 className="text-[#111318] dark:text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight">
                    Let's get <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#ef4444]">
                        connected
                    </span>
                </h1>
                <p className="text-[#616f89] dark:text-gray-400 text-lg leading-relaxed max-w-md">
                    We’ll send a code to verify it’s really you. No spam, just vibes.
                </p>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="sm:w-32 flex-shrink-0">
                        <label className="block text-sm font-bold text-[#111318] dark:text-gray-200 mb-2 ml-2">
                            Code
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span className="text-xl">🇮🇳</span>
                            </div>
                            <input
                                className="w-full h-14 pl-12 pr-4 bg-white dark:bg-[#1a2233] border-2 border-[#e5e7eb] dark:border-gray-700 rounded-full text-[#111318] dark:text-white font-bold text-lg focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
                                placeholder="+91"
                                type="text"
                                readOnly
                                value={countryCode}
                            />
                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">
                                <span className="material-symbols-outlined text-sm">expand_more</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-grow">
                        <label className="block text-sm font-bold text-[#111318] dark:text-gray-200 mb-2 ml-2">
                            Phone Number
                        </label>
                        <div className="relative group">
                            <input
                                className={`w-full h-14 px-6 bg-white dark:bg-[#1a2233] border-2 rounded-full text-[#111318] dark:text-white font-bold text-lg placeholder:text-gray-300 dark:placeholder:text-gray-600 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none group-hover:border-gray-300 dark:group-hover:border-gray-600 ${error ? 'border-secondary-red' : 'border-[#e5e7eb] dark:border-gray-700'
                                    }`}
                                placeholder="(555) 000-0000"
                                type="tel"
                                value={phone}
                                onChange={handlePhoneChange}
                            />
                            {error && (
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-secondary-red">
                                    <span className="material-symbols-outlined">error</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Dynamic Error Message */}
                {error && (
                    <div className="flex items-center gap-2 text-secondary-red bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-lg text-sm font-medium animate-bounce">
                        <span className="material-symbols-outlined text-lg">warning</span>
                        {error}
                    </div>
                )}

                <button
                    disabled={isLoading}
                    className="w-full h-14 bg-primary hover:bg-primary-hover text-white text-lg font-bold rounded-full transition-all transform hover:-translate-y-1 active:translate-y-0 active:shadow-none shadow-btn-3d flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <span>Sending Code...</span>
                    ) : (
                        <>
                            <span>Send Verification Code</span>
                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                                arrow_forward
                            </span>
                        </>
                    )}
                </button>
            </form>

            {/* Footer / Trust */}
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-center sm:justify-start gap-6 text-[#616f89] dark:text-gray-500 text-sm font-medium">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-lg">lock</span>
                        <span>Secure Login</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-lg">verified_user</span>
                        <span>Privacy Protected</span>
                    </div>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-600 text-center sm:text-left">
                    By continuing, you agree to our <a href="#" className="underline hover:text-primary">Terms of Service</a> and <a href="#" className="underline hover:text-primary">Privacy Policy</a>.
                </p>
            </div>
        </div>
    );
};

export default PhoneForm;
