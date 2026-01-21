import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiCall } from '../context/AuthContext';

export const usePhoneSignup = () => {
    const navigate = useNavigate();
    const [phone, setPhone] = useState('');
    const [countryCode] = useState('+91');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        // Allow only numbers and formatting characters
        if (/^[\d\s()-]*$/.test(value)) {
            setPhone(value);
            setError('');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Basic validation
        const cleanPhone = phone.replace(/\D/g, '');
        if (cleanPhone.length < 10) {
            setError('Please enter a valid phone number');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const formattedPhone = `${countryCode}${cleanPhone}`;

            const response = await apiCall('/otp/send', {
                method: 'POST',
                body: JSON.stringify({ phone_number: formattedPhone }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to send OTP');
            }

            // Store phone number for verification step
            localStorage.setItem('phone_auth_data', JSON.stringify({ phone: formattedPhone }));

            navigate('/otp');
        } catch (err: any) {
            console.error('OTP Send Error:', err);
            setError(err.message || 'Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return {
        phone,
        countryCode,
        isLoading,
        error,
        handlePhoneChange,
        handleSubmit
    };
};
