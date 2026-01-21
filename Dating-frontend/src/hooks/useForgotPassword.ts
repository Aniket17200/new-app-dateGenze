import { useState, type FormEvent, type ChangeEvent } from 'react';

export const useForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (status === 'error') setStatus('idle');
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');

        // Simulate API call
        setTimeout(() => {
            // Basic mock validation
            if (email.includes('@')) {
                console.log(`Reset link sent to: ${email}`);
                setStatus('success');
            } else {
                setStatus('error');
            }
        }, 1500);
    };

    return {
        email,
        status,
        handleChange,
        handleSubmit
    };
};
