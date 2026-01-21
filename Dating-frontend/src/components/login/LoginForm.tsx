import { useLoginForm } from '../../hooks/useLoginForm';
import { Link } from 'react-router-dom';

const LoginForm = () => {
    const {
        formData,
        showPassword,
        isLoading,
        handleChange,
        togglePasswordVisibility,
        handleSubmit
    } = useLoginForm();

    return (
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-24 lg:px-16 relative bg-background-light dark:bg-background-dark">
            <div className="w-full max-w-[480px] flex flex-col gap-8">

                <div className="flex flex-col gap-2">
                    <p className="text-[#111318] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Welcome Back!</p>
                    <p className="text-[#616f89] dark:text-slate-400 text-lg font-medium">Ready for your next match?</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <label className="flex flex-col gap-2">
                        <span className="text-[#111318] dark:text-white text-sm font-bold ml-1">Email Address</span>
                        <div className="relative">
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="flex w-full min-w-0 resize-none rounded-full text-[#111318] dark:text-white bg-white dark:bg-[#1e2736] border border-gray-200 dark:border-gray-700 h-14 px-6 text-base font-normal leading-normal placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                                placeholder="yourname@example.com"
                                required
                            />
                            <div className="absolute right-5 top-1/2 -translate-y-1/2 text-primary">
                                <span className="material-symbols-outlined">mail</span>
                            </div>
                        </div>
                    </label>

                    <label className="flex flex-col gap-2">
                        <span className="text-[#111318] dark:text-white text-sm font-bold ml-1">Password</span>
                        <div className="relative">
                            <input
                                name="password"
                                type={showPassword ? "text" : "password"}
                                value={formData.password}
                                onChange={handleChange}
                                className="flex w-full min-w-0 resize-none rounded-full text-[#111318] dark:text-white bg-white dark:bg-[#1e2736] border border-gray-200 dark:border-gray-700 h-14 px-6 text-base font-normal leading-normal placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                                placeholder="Enter your password"
                                required
                            />
                            <div
                                onClick={togglePasswordVisibility}
                                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer hover:text-primary transition-colors select-none"
                            >
                                <span className="material-symbols-outlined">
                                    {showPassword ? 'visibility' : 'visibility_off'}
                                </span>
                            </div>
                        </div>
                    </label>

                    <div className="flex justify-end">
                        <Link className="text-sm font-bold text-primary hover:text-blue-700 transition-colors" to="/forgot-password">Forgot Password?</Link>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-14 bg-primary hover:bg-blue-700 text-white font-bold text-lg rounded-full shadow-lg shadow-primary/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        <span>{isLoading ? 'Logging In...' : 'Log In'}</span>
                        {!isLoading && <span className="material-symbols-outlined text-xl">arrow_forward</span>}
                    </button>
                </form>

                <div className="text-center mt-2">
                    <p className="text-[#616f89] dark:text-slate-400 font-medium">
                        Don't have an account?
                        <Link className="text-primary font-bold hover:underline ml-1" to="/signup">Sign up</Link>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default LoginForm;
