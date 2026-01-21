import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Navbar from '../components/Navbar';
import VisualSide from '../components/login/VisualSide';

const ResetPasswordPage = () => {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'error' | 'success', text: string } | null>(null);

    // Listen for password recovery session
    useEffect(() => {
        supabase.auth.onAuthStateChange(async (event, session) => {
            if (event === "PASSWORD_RECOVERY") {
                // User is signed in with a temporary session, safe to update password
                console.log("Recovery session active");
            }
        });
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setMessage({ type: 'error', text: "Passwords do not match" });
            return;
        }

        if (password.length < 6) {
            setMessage({ type: 'error', text: "Password must be at least 6 characters" });
            return;
        }

        setIsLoading(true);
        setMessage(null);

        try {
            const { error } = await supabase.auth.updateUser({ password: password });

            if (error) throw error;

            setMessage({ type: 'success', text: "Password updated successfully!" });

            // Redirect to login after 2 seconds
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (error: any) {
            setMessage({ type: 'error', text: error.message });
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
                            <p className="text-[#111318] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Reset Password</p>
                            <p className="text-[#616f89] dark:text-slate-400 text-lg font-medium">Enter your new password below.</p>
                        </div>

                        {message && (
                            <div className={`p-4 rounded-xl text-sm font-bold ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                            <label className="flex flex-col gap-2">
                                <span className="text-[#111318] dark:text-white text-sm font-bold ml-1">New Password</span>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="flex w-full min-w-0 resize-none rounded-full text-[#111318] dark:text-white bg-white dark:bg-[#1e2736] border border-gray-200 dark:border-gray-700 h-14 px-6 text-base font-normal leading-normal placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                                    placeholder="Minimum 6 characters"
                                    required
                                />
                            </label>

                            <label className="flex flex-col gap-2">
                                <span className="text-[#111318] dark:text-white text-sm font-bold ml-1">Confirm Password</span>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="flex w-full min-w-0 resize-none rounded-full text-[#111318] dark:text-white bg-white dark:bg-[#1e2736] border border-gray-200 dark:border-gray-700 h-14 px-6 text-base font-normal leading-normal placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                                    placeholder="Re-enter password"
                                    required
                                />
                            </label>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-14 bg-primary hover:bg-blue-700 text-white font-bold text-lg rounded-full shadow-lg shadow-primary/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                <span>{isLoading ? 'Updating...' : 'Set New Password'}</span>
                            </button>
                        </form>

                    </div>
                </div>
            </main>
        </div>
    );
};

export default ResetPasswordPage;
