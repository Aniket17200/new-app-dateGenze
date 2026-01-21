import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BackgroundBlobs from '../components/email_verification/BackgroundBlobs';
import Header from '../components/email_verification/Header';

const EmailVerification = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [isVerifying, setIsVerifying] = useState(false);
    const [attempt, setAttempt] = useState(0);

    // Get stored email
    const storedEmail = localStorage.getItem('signup_email') || 'your email';

    // Poll for verification status
    useEffect(() => {
        let intervalId: number;

        const checkStatus = async () => {
            try {
                // If we don't have an email to check, we can't do much
                if (!storedEmail || storedEmail === 'your email') return;

                const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
                const response = await fetch(`${baseUrl}/auth/check-status?email=${encodeURIComponent(storedEmail)}`);

                if (response.ok) {
                    const data = await response.json();
                    if (data.verified) {
                        setIsVerifying(true);

                        // Priority: User data from backend response > Temp local storage
                        let userToLogin = data.user;

                        if (!userToLogin) {
                            const tempUserStr = localStorage.getItem('temp_user_data');
                            if (tempUserStr) {
                                try {
                                    userToLogin = JSON.parse(tempUserStr);
                                } catch (e) {
                                    console.error("Failed to parse temp user", e);
                                }
                            }
                        }

                        if (userToLogin) {
                            // Ensure verified flag is true
                            userToLogin.is_email_verified = true;
                            login('VERIFIED_LINK_' + userToLogin.id, userToLogin);
                        }

                        // Clear interval
                        clearInterval(intervalId);

                        // Navigate to profile setup
                        setTimeout(() => {
                            navigate('/profile-setup');
                        }, 1500);
                    }
                }
            } catch (err) {
                console.error("Status check failed", err);
            }
        };

        // Check immediately
        checkStatus();

        // Check every 3 seconds
        intervalId = setInterval(() => {
            setAttempt(prev => prev + 1);
            checkStatus();
        }, 3000);

        return () => clearInterval(intervalId);
    }, [storedEmail, navigate]);

    const handleResend = async () => {
        // Logic to trigger API resend would go here
        alert("If you haven't received the email, please check your spam folder or try signing up again.");
    };

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display antialiased overflow-x-hidden relative">
            <BackgroundBlobs />
            <Header />

            {/* Main Content */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8 w-full">
                <div className="w-full max-w-[480px] flex flex-col gap-6">

                    {/* Card Container */}
                    <div className="bg-white dark:bg-slate-800 rounded-[2rem] shadow-xl shadow-slate-200/50 dark:shadow-black/20 border border-slate-100 dark:border-slate-700 overflow-hidden relative">
                        {/* Decorative Top Edge */}
                        <div className="h-2 w-full bg-gradient-to-r from-primary via-purple-500 to-accent"></div>

                        <div className="p-8 pb-10 flex flex-col items-center">
                            {/* 3D Illustration Area */}
                            <div className="mb-6 relative group">
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-2xl opacity-60 group-hover:opacity-80 transition-opacity"></div>
                                <div
                                    className="relative w-32 h-32 md:w-40 md:h-40 bg-center bg-contain bg-no-repeat z-10 drop-shadow-lg transform transition-transform duration-500 hover:scale-110 hover:-rotate-3"
                                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAOAcNUkmyzh4gWRADSx80-JQyKaL3AW2mCiE-p9i9UyMxdxlJBiOxoSzAwNeqdIl5wxOeeDLUoIUjG0cJlqgBz462FmwHAnjLxzkT6FtvMoAjeceH6W52QKw69dhX9qZ_8LXRYTgaD0KySHXEnmQ6L47ddlnp9Be6RZoDO6CwbI3WON2YwarJcJiQMTmk37lpVKTsJQyNdNpTbZ6NPc8NWI_An5Ijagn9hCE1bR5xxO2It8ibu4igZefEEBO9JWefNF6K0wHPHIns")' }}
                                >
                                    <div className="absolute -top-2 -right-2 text-accent animate-bounce duration-[2000ms]">
                                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                                    </div>
                                    <div className="absolute bottom-0 -left-2 text-primary animate-pulse">
                                        <span className="material-symbols-outlined text-3xl">mark_email_unread</span>
                                    </div>
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="text-center space-y-3 mb-8">
                                <h1 className="text-slate-900 dark:text-white text-3xl md:text-[32px] font-extrabold tracking-tight leading-tight">
                                    Check your inbox
                                </h1>
                                <p className="text-slate-500 dark:text-slate-400 text-base font-medium leading-relaxed max-w-xs mx-auto">
                                    We sent a verification link to <span className="text-slate-900 dark:text-white font-bold">{storedEmail}</span>.<br />
                                    Click the link to verify your account.
                                </p>
                            </div>

                            {/* Status Indicator */}
                            <div className="w-full mb-8 flex flex-col items-center gap-2">
                                {isVerifying ? (
                                    <div className="flex items-center gap-2 text-green-500 font-bold text-lg animate-pulse">
                                        <span className="material-symbols-outlined">check_circle</span>
                                        <span>Verified! Redirecting...</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                                        <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                        <span>Waiting for verification...</span>
                                    </div>
                                )}
                            </div>

                            {/* Resend Option */}
                            <div className="mt-2 text-center">
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                                    Didn't receive the email?
                                    <button
                                        onClick={handleResend}
                                        className="ml-1 text-primary hover:text-blue-600 font-bold hover:underline cursor-pointer transition-colors"
                                    >
                                        Resend
                                    </button>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer Support Link */}
                    <div className="text-center">
                        <a className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary font-medium transition-colors" href="#">
                            <span className="material-symbols-outlined text-[18px]">help</span>
                            Need help? Contact Support
                        </a>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default EmailVerification;
