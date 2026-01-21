import React from "react";
import { useSignupForm } from '../hooks/useSignupForm.ts';
// Hook import verified
import InputGroup from "../components/signup/InputGroup";
import PasswordStrength from "../components/signup/PasswordStrength";
import VisualPanel from "../components/signup/VisualPanel";

const SignupStep1: React.FC = () => {
    const {
        formData,
        uiState,
        passwordStrength,
        handleChange,
        toggleVisibility,
        handleSubmit,
    } = useSignupForm();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white antialiased overflow-hidden selection:bg-primary/20 selection:text-primary h-screen w-full flex flex-col lg:flex-row p-2 sm:p-4 lg:p-6 gap-4 lg:gap-6">

            {/* Left Form Panel */}
            <div className="flex w-full flex-col justify-between bg-white dark:bg-[#101622] lg:w-[480px] xl:w-[540px] rounded-[2.5rem] px-6 py-6 md:px-10 z-10 shadow-2xl shadow-gray-200/50 dark:shadow-none border border-white/50 dark:border-gray-800 overflow-y-auto custom-scrollbar h-full lg:flex-none mx-auto lg:mx-0">

                {/* Header */}
                <header className="flex items-center gap-2.5 shrink-0">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-xl">favorite</span>
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-[#111318] dark:text-white">
                        DatingApp
                    </h2>
                </header>

                {/* Main Content */}
                <main className="flex flex-col justify-center flex-grow py-8 max-w-[360px] w-full mx-auto">
                    {/* Progress Indicator */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                                Step 1 of 4
                            </span>
                            <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500">
                                Account Setup
                            </span>
                        </div>
                        <div className="h-1 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                            <div className="h-full w-[25%] rounded-full bg-gradient-to-r from-primary to-[#5b8efc]"></div>
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="mb-8">
                        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#111318] dark:text-white mb-2 leading-tight">
                            Let's get you <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent">started</span>.
                        </h1>
                        <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                            Create your account to start matching with people nearby.
                        </p>
                    </div>

                    {/* Form */}
                    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                        <InputGroup
                            id="email"
                            name="email"
                            type="email"
                            label="Email Address"
                            placeholder="hello@example.com"
                            icon="mail"
                            value={formData.email}
                            onChange={handleChange}
                        />

                        <div>
                            <InputGroup
                                id="password"
                                name="password"
                                type="password"
                                label="Create Password"
                                placeholder="Min. 8 characters"
                                icon="lock"
                                value={formData.password}
                                onChange={handleChange}
                                isPassword
                                isVisible={uiState.showPassword}
                                onToggle={() => toggleVisibility("showPassword")}
                            />
                            <PasswordStrength strength={passwordStrength} />
                        </div>

                        <InputGroup
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            label="Confirm Password"
                            placeholder="Re-enter password"
                            icon="lock_reset"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            isPassword
                            isVisible={uiState.showConfirm}
                            onToggle={() => toggleVisibility("showConfirm")}
                        />

                        <button
                            type="submit"
                            disabled={uiState.isSubmitting}
                            className="mt-4 w-full h-12 rounded-full bg-primary text-white text-sm font-bold tracking-wide shadow-lg shadow-primary/25 hover:bg-blue-600 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
                        >
                            <span>{uiState.isSubmitting ? "Processing..." : "Continue"}</span>
                            <span className="material-symbols-outlined text-lg group-hover:translate-x-0.5 transition-transform">
                                arrow_forward
                            </span>
                        </button>
                    </form>
                </main>

                <p className="mt-4 text-center text-[10px] text-gray-400 dark:text-gray-500 shrink-0">
                    By continuing, you agree to our{" "}
                    <a className="text-primary hover:underline font-medium" href="#">
                        Terms
                    </a>{" "}
                    and{" "}
                    <a className="text-primary hover:underline font-medium" href="#">
                        Privacy Policy
                    </a>.
                </p>
            </div>

            {/* Right Visual Panel */}
            <VisualPanel />

            {/* Mobile Sticky Button */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md dark:bg-black/90 border-t border-gray-100 dark:border-gray-800 z-50 md:hidden">
                <button
                    onClick={handleSubmit}
                    disabled={uiState.isSubmitting}
                    className="w-full h-12 rounded-full bg-primary text-white text-sm font-bold tracking-wide shadow-lg flex items-center justify-center gap-2"
                >
                    <span>Continue</span>
                    <span className="material-symbols-outlined text-base">
                        arrow_forward
                    </span>
                </button>
            </div>
        </div>
    );
};

export default SignupStep1;
