import { useState, useEffect } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export const useSignupForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [uiState, setUiState] = useState({
        showPassword: false,
        showConfirm: false,
        isSubmitting: false,
    });

    const [passwordStrength, setPasswordStrength] = useState(0);

    // Calculate password strength
    useEffect(() => {
        const pwd = formData.password;
        let score = 0;
        if (!pwd) {
            setPasswordStrength(0);
            return;
        }
        if (pwd.length > 8) score += 1;
        if (/[A-Z]/.test(pwd)) score += 1;
        if (/[0-9]/.test(pwd)) score += 1;
        if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
        setPasswordStrength(score);
    }, [formData.password]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const toggleVisibility = (field: "showPassword" | "showConfirm") => {
        setUiState((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Basic validation
        if (!formData.email || !formData.password || !formData.confirmPassword) {
            alert("Please fill in all fields");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        if (formData.password.length < 8) {
            alert("Password must be at least 8 characters");
            return;
        }

        setUiState((prev) => ({ ...prev, isSubmitting: true }));

        try {
            // Get phone number from previous step (stored in localStorage)
            const phoneData = localStorage.getItem('phone_auth_data');
            const phoneNumber = phoneData ? JSON.parse(phoneData).phone : '';

            const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
            const response = await fetch(`${baseUrl}/auth/signup`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    phone_number: phoneNumber
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Signup failed');
            }

            const data = await response.json();
            console.log("Signup successful:", data);

            // Store email for verification page
            localStorage.setItem('signup_email', formData.email);
            // Store temp user data
            if (data.user) {
                localStorage.setItem('temp_user_data', JSON.stringify(data.user));
            }

            // Navigate to email verification
            navigate('/email-verification');

        } catch (error: any) {
            console.error("Signup error:", error);
            alert(error.message || "Signup failed. Please try again.");
        } finally {
            setUiState((prev) => ({ ...prev, isSubmitting: false }));
        }
    };

    return {
        formData,
        uiState,
        passwordStrength,
        handleChange,
        toggleVisibility,
        handleSubmit,
    };
};
