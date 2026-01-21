import { useState, ChangeEvent, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import VisualSide from '../components/login/VisualSide';
import Navbar from '../components/Navbar';
import { apiCall } from '../context/AuthContext';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsLoading(true);
        try {
            const response = await apiCall('/auth/forgot-password', {
                method: 'POST',
                body: JSON.stringify({ email })
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to send reset email');
            }

            setIsSent(true);
        } catch (error: any) {
            alert(error.message || "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111318] dark:text-white transition-colors duration-200 min-h-screen flex flex-col font-display">
            <Navbar />

            <main className="flex-1 flex w-full h-full min-h-screen">
                <VisualSide />

                {/* Form Side */}
                <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-24 lg:px-16 relative bg-background-light dark:bg-background-dark">
                    <div className="w-full max-w-[480px] flex flex-col gap-8">

                        <div className="flex flex-col gap-2">
                            <Link to="/login" className="flex items-center gap-1 text-slate-500 font-bold text-sm mb-4 hover:text-primary transition-colors">
                                <span className="material-symbols-outlined text-lg">arrow_back</span>
                                Back to Login
                            </Link>

                            <p className="text-[#111318] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Forgot Password?</p>
                            <p className="text-[#616f89] dark:text-slate-400 text-lg font-medium">Don't worry, we'll send you reset instructions.</p>
                        </div>

                        {!isSent ? (
                            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                                <label className="flex flex-col gap-2">
                                    <span className="text-[#111318] dark:text-white text-sm font-bold ml-1">Email Address</span>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="flex w-full min-w-0 resize-none rounded-full text-[#111318] dark:text-white bg-white dark:bg-[#1e2736] border border-gray-200 dark:border-gray-700 h-14 px-6 text-base font-normal leading-normal placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                                            placeholder="yourname@example.com"
                                            required
                                        />
                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-primary">
                                            <span className="material-symbols-outlined">mail</span>
                                        </div>
                                    </div>
                                </label>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full h-14 bg-primary hover:bg-blue-700 text-white font-bold text-lg rounded-full shadow-lg shadow-primary/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    <span>{isLoading ? 'Sending...' : 'Send Reset Link'}</span>
                                    {!isLoading && <span className="material-symbols-outlined text-xl">send</span>}
                                </button>
                            </form>
                        ) : (
                            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-3xl p-8 flex flex-col items-center text-center gap-4">
                                <div className="w-16 h-16 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center text-green-600 dark:text-green-300">
                                    <span className="material-symbols-outlined text-3xl">mark_email_read</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-green-800 dark:text-green-200 mb-2">Check your inbox</h3>
                                    <p className="text-green-700 dark:text-green-300">
                                        We've sent password reset instructions to <strong>{email}</strong>.
                                    </p>
                                </div>
                                <button
                                    onClick={() => setIsSent(false)}
                                    className="text-green-700 dark:text-green-300 font-bold hover:underline mt-2"
                                >
                                    Try another email
                                </button>
                            </div>
                        )}

                    </div>
                </div>
            </main>
        </div>
    );
};

export default ForgotPassword;
