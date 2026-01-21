import { useState, useRef, useEffect, ChangeEvent, KeyboardEvent, ClipboardEvent } from 'react';

interface UseOtpProps {
    length?: number;
    timerDuration?: number; // in seconds
}

export const useOtp = ({ length = 6, timerDuration = 45 }: UseOtpProps = {}) => {
    const [otp, setOtp] = useState<string[]>(new Array(length).fill(""));
    const [timeLeft, setTimeLeft] = useState(timerDuration);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Timer Logic
    useEffect(() => {
        if (timeLeft <= 0) return;
        const intervalId = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(intervalId);
    }, [timeLeft]);

    const resetTimer = () => setTimeLeft(timerDuration);

    // Focus Management
    const focusInput = (index: number) => {
        inputRefs.current[index]?.focus();
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const value = e.target.value;
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        // Take the last character entered
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        // Move to next input if value exists
        if (value && index < length - 1) {
            focusInput(index + 1);
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            // Move back if current is empty
            focusInput(index - 1);
        } else if (e.key === "ArrowLeft" && index > 0) {
            focusInput(index - 1);
        } else if (e.key === "ArrowRight" && index < length - 1) {
            focusInput(index + 1);
        }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").slice(0, length);
        if (!/^\d+$/.test(pastedData)) return; // Only numbers

        const digits = pastedData.split("");
        const newOtp = [...otp];

        digits.forEach((digit, i) => {
            newOtp[i] = digit;
        });

        setOtp(newOtp);

        // Focus the box after the last pasted digit
        const focusIndex = Math.min(digits.length, length - 1);
        focusInput(focusIndex);
    };

    return {
        otp,
        timeLeft,
        inputRefs,
        handleChange,
        handleKeyDown,
        handlePaste,
        resetTimer
    };
};
