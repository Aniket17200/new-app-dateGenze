import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOtpVerify } from '../hooks/useOtpVerify';
import VisualSection from '../components/otp/VisualSection';

const OtpVerification: React.FC = () => {
    const {
        otp,
        timer,
        // isResendActive, // Unused
        inputRefs,
        handleChange,
        handleKeyDown,
        handlePaste,
        handleResend,
        handleSubmit,
        error // Get error from hook
    } = useOtpVerify(6);

    const [phone, setPhone] = useState('');

    useEffect(() => {
        const phoneData = localStorage.getItem('phone_auth_data');
        if (phoneData) {
            try {
                const { phone } = JSON.parse(phoneData);
                setPhone(phone);
            } catch (e) {
                console.error("Error parsing phone data", e);
            }
        }
    }, []);

    // Format timer (00:45)
    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const navigate = useNavigate();

    return (
        <div className="min-h-screen w-full flex flex-col lg:flex-row bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white overflow-x-hidden">

            {/* Left Section: Content & Form */}
            <div className="flex-1 flex flex-col relative bg-white dark:bg-[#1a202c] lg:rounded-r-[3rem] z-10 shadow-2xl">

                {/* Page Header (Not Global Navbar) */}
                <header className="flex items-center justify-between px-6 py-6 lg:px-12 lg:py-8">
                    <button onClick={() => navigate('/signup')} className="flex items-center gap-3 group text-[#111318] dark:text-white hover:text-primary transition-colors">
                        <div className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-primary/10 transition-colors">
                            <span className="material-symbols-outlined text-xl leading-none">arrow_back</span>
                        </div>
                        <span className="text-sm font-bold tracking-tight">Wrong number?</span>
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-blue-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                            <span className="material-symbols-outlined text-sm">favorite</span>
                        </div>
                        <span className="font-black text-xl tracking-tight text-primary">DatingApp</span>
                    </div>
                </header>

                {/* Main Form Content */}
                <main className="flex-1 flex flex-col justify-center px-6 lg:px-24 max-w-3xl mx-auto w-full">

                    <div className="mb-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-red/10 text-accent-red text-xs font-bold mb-4 border border-accent-red/20">
                            <span className="material-symbols-outlined text-base">security</span>
                            Secure Login
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-black leading-[1.1] tracking-[-0.03em] mb-4 text-[#111318] dark:text-white">
                            It's a Match! <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">But first...</span>
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed max-w-md">
                            We sent a verification code to <span className="font-bold text-[#111318] dark:text-white whitespace-nowrap">{phone || "your number"}</span>.
                            Enter it below to start swiping.
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl flex items-center gap-2 animate-bounce">
                            <span className="material-symbols-outlined">error</span>
                            <span className="font-medium">{error}</span>
                        </div>
                    )}

                    {/* OTP Input Group */}
                    <div className="mb-8">
                        <fieldset className="flex flex-wrap gap-3 sm:gap-4 justify-start">
                            {otp.map((digit, idx) => (
                                <React.Fragment key={idx}>
                                    <input
                                        ref={(el) => { if (el) inputRefs.current[idx] = el; }}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        autoFocus={idx === 0}
                                        placeholder="•"
                                        onChange={(e) => handleChange(e, idx)}
                                        onKeyDown={(e) => handleKeyDown(e, idx)}
                                        onPaste={handlePaste}
                                        className="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold rounded-2xl border-2 border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/20 focus:outline-none transition-all duration-200 placeholder-slate-300"
                                    />
                                    {/* Decorative Dash in middle */}
                                    {idx === 2 && (
                                        <div className="w-2 flex items-center justify-center">
                                            <span className="block w-2 h-1 bg-slate-200 dark:bg-slate-700 rounded-full"></span>
                                        </div>
                                    )}
                                </React.Fragment>
                            ))}
                        </fieldset>
                    </div>

                    {/* Timer & Resend */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
                        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full">
                            <span className="material-symbols-outlined text-primary text-xl">timer</span>
                            <span className="text-sm font-bold tabular-nums text-slate-700 dark:text-slate-200">
                                {formatTime(timer)}
                            </span>
                        </div>
                        <div className="flex items-center text-sm font-medium">
                            <span className="text-slate-500 dark:text-slate-400 mr-1">Didn't get a code?</span>
                            <button
                                onClick={handleResend}
                                disabled={timer > 0}
                                className={`font-bold underline decoration-2 underline-offset-4 transition-all ${timer > 0 ? 'text-slate-400 cursor-not-allowed decoration-transparent' : 'text-accent-red hover:text-red-600 decoration-accent-red/30 hover:decoration-accent-red'}`}
                            >
                                Resend Code
                            </button>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-4">
                        <button
                            onClick={handleSubmit}
                            className="btn-3d w-full sm:w-auto min-w-[200px] h-14 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-lg tracking-wide flex items-center justify-center gap-3 transition-colors"
                        >
                            <span>Verify & Login</span>
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                            By verifying, you agree to our Terms of Service and Privacy Policy.
                        </p>
                    </div>

                </main>
            </div>

            {/* Right Section: Visual Illustration */}
            <VisualSection />
        </div>
    );
};

export default OtpVerification;
