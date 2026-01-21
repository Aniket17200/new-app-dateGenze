import { useState, useRef, useEffect } from 'react';
import type { ChangeEvent, KeyboardEvent, ClipboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiCall, useAuth } from '../context/AuthContext';

export const useOtpVerify = (otpLength: number = 4) => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [otp, setOtp] = useState<string[]>(new Array(otpLength).fill(""));
    const [timer, setTimer] = useState(30);
    const [isResendActive, setIsResendActive] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [error, setError] = useState('');

    // Refs to control input focus programmatically
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Timer Countdown Effect
    useEffect(() => {
        let interval: number | undefined;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else {
            setIsResendActive(true);
        }
        return () => clearInterval(interval);
    }, [timer]);

    const handleResend = async () => {
        // Logic to trigger API resend
        try {
            const phoneData = localStorage.getItem('phone_auth_data');
            if (!phoneData) {
                setError("Phone number not found. Please restart.");
                return;
            }
            const { phone } = JSON.parse(phoneData);

            await apiCall('/otp/send', {
                method: 'POST',
                body: JSON.stringify({ phone_number: phone })
            });

            setTimer(30);
            setIsResendActive(false);
            setOtp(new Array(otpLength).fill(""));
            inputRefs.current[0]?.focus();
            setError('');
        } catch (err) {
            console.error("Resend error", err);
            setError("Failed to resend code.");
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const value = e.target.value;
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        // Allow only last entered character
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);
        setError('');

        // Move to next input if value is entered
        if (value && index < otpLength - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            // Move back if current is empty
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").slice(0, otpLength);
        if (!/^\d+$/.test(pastedData)) return;

        const digits = pastedData.split("");
        const newOtp = [...otp];
        digits.forEach((digit, i) => {
            newOtp[i] = digit;
        });
        setOtp(newOtp);

        // Focus the box after the last pasted digit
        const nextIndex = Math.min(digits.length, otpLength - 1);
        inputRefs.current[nextIndex]?.focus();
    };

    const handleSubmit = async () => {
        setIsVerifying(true);
        setError('');
        const code = otp.join("");

        try {
            const phoneData = localStorage.getItem('phone_auth_data');
            if (!phoneData) {
                setError("Session expired. Please start over.");
                setIsVerifying(false);
                return;
            }
            const { phone } = JSON.parse(phoneData);

            const response = await apiCall('/otp/verify', {
                method: 'POST',
                body: JSON.stringify({ phone_number: phone, code })
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Invalid OTP');
            }

            const data = await response.json();

            // Login the user with token and user data from backend
            login(data.token, data.user);

            // Navigate based on user state
            if (data.is_new || (data.user && !data.user.is_email_verified)) {
                // Determine if we need to go to signup step 1 (Email Registration)
                navigate('/signup/step1'); // Assuming this route exists for Email/Password setup
            } else if (!data.user.is_profile_complete) {
                navigate('/profile-setup');
            } else {
                navigate('/profile-feed');
            }

        } catch (err: any) {
            console.error(err);
            setError(err.message || "Verification failed");
        } finally {
            setIsVerifying(false);
        }
    };

    return {
        otp,
        timer,
        isResendActive,
        isVerifying,
        inputRefs,
        handleChange,
        handleKeyDown,
        handlePaste,
        handleResend,
        handleSubmit,
        error
    };
};
