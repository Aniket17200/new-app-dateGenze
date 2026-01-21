import { useState, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, apiCall } from '../context/AuthContext';

export const useLoginForm = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { value, name } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const togglePasswordVisibility = () => {
        setShowPassword(prev => !prev);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            alert("Please fill in both fields.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await apiCall('/auth/login', {
                method: 'POST',
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Login failed');
            }

            const data = await response.json();

            // Login user in context
            login(data.token, data.user);

            // Redirect Logic
            const user = data.user;

            if (!user.is_email_verified) {
                // IMPORTANT: Store email so verification page knows who it is
                localStorage.setItem('signup_email', user.email);
                navigate('/email-verification');
            } else if (!user.is_profile_complete) {
                navigate('/profile-setup');
            } else {
                navigate('/profile-feed');
            }

        } catch (error: any) {
            console.error("Login Error:", error);
            alert(error.message || "An error occurred during login.");
        } finally {
            setIsLoading(false);
        }
    };

    return {
        formData,
        showPassword,
        isLoading,
        handleChange,
        togglePasswordVisibility,
        handleSubmit
    };
};
