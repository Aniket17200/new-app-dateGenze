import React from 'react';
import Navbar from '../Navbar';
import InputField from './components/InputField.tsx';
import PasswordMeter from './components/PasswordMeter.tsx';
import VisualSide from './components/VisualSide.tsx';

import { useSignupForm } from '../../hooks/useSignupForm';

const SignupPage: React.FC = () => {
    const {
        formData,
        uiState,
        passwordStrength,
        handleChange,
        toggleVisibility,
        handleSubmit
    } = useSignupForm();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white antialiased overflow-x-hidden">
            <Navbar />
            <div className="relative flex min-h-screen w-full flex-row">

                {/* Left Side: Form */}
                <div className="flex w-full flex-col justify-center bg-white dark:bg-background-dark lg:w-1/2 px-6 py-6 md:px-12 lg:px-16 z-10 shadow-xl lg:shadow-none mx-auto lg:mx-0 pt-24">

                    <main className="flex flex-col justify-center grow py-4 lg:py-8">
                        {/* Progress Bar */}
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-bold text-primary uppercase tracking-wider">Step 1 of 4</span>
                                <span className="text-xs font-medium text-gray-400 dark:text-gray-500">Account Setup</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                                <div className="h-full w-[25%] rounded-full bg-linear-to-r from-primary to-[#5b8efc]"></div>
                            </div>
                        </div>

                        {/* Headings */}
                        <div className="mb-6">
                            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#111318] dark:text-white mb-2 leading-tight">
                                Let's get you <span className="bg-clip-text text-transparent bg-linear-to-br from-primary to-accent-red">started</span>.
                            </h1>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                                Create your account to start matching.
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <InputField
                                id="email"
                                name="email"
                                label="Email Address"
                                type="email"
                                placeholder="hello@example.com"
                                icon="mail"
                                value={formData.email}
                                onChange={handleChange}
                            />

                            <div>
                                <InputField
                                    id="password"
                                    name="password"
                                    label="Create Password"
                                    type="password"
                                    placeholder="Min. 8 characters"
                                    icon="lock"
                                    value={formData.password}
                                    onChange={handleChange}
                                    showToggle
                                    isVisible={uiState.showPassword}
                                    onToggle={() => toggleVisibility('showPassword')}
                                />
                                <PasswordMeter strength={passwordStrength} />
                            </div>

                            <InputField
                                id="confirmPassword"
                                name="confirmPassword"
                                label="Confirm Password"
                                type="password"
                                placeholder="Re-enter your password"
                                icon="lock_reset"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                showToggle
                                isVisible={uiState.showConfirm}
                                onToggle={() => toggleVisibility('showConfirm')}
                            />

                            <button
                                type="submit"
                                disabled={uiState.isSubmitting}
                                className="hidden lg:flex mt-4 w-full h-12 rounded-full bg-primary text-white text-sm font-bold tracking-wide shadow-glow hover:bg-blue-600 hover:scale-[1.01] active:scale-[0.98] transition-all items-center justify-center gap-2 disabled:opacity-70"
                            >
                                <span>{uiState.isSubmitting ? 'Processing...' : 'Continue'}</span>
                                <span className="material-symbols-outlined text-base">arrow_forward</span>
                            </button>
                        </form>

                        <p className="mt-6 text-center text-[10px] md:text-xs text-gray-400 dark:text-gray-500">
                            By clicking Continue, you agree to our <a href="#" className="text-primary hover:underline">Terms of Service</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
                        </p>
                    </main>
                </div>

                {/* Right Side: Visuals */}
                <div className="hidden lg:flex lg:w-1/2 bg-[#f6f6f8] dark:bg-[#0a0f18] rounded-r-2xl overflow-hidden">
                    <VisualSide />
                </div>
            </div>

            {/* Mobile Sticky Footer */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800 z-50">
                <button
                    onClick={handleSubmit}
                    disabled={uiState.isSubmitting}
                    className="w-full h-12 rounded-full bg-primary text-white text-sm font-bold tracking-wide shadow-lg flex items-center justify-center gap-2 disabled:opacity-70"
                >
                    <span>{uiState.isSubmitting ? 'Processing...' : 'Continue'}</span>
                </button>
            </div>
        </div>
    );
};

export default SignupPage;
