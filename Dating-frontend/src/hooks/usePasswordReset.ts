import { useState, type ChangeEvent, type FormEvent } from "react";

interface PasswordCriteria {
    minLength: boolean;
    hasUppercase: boolean;
    hasSpecialChar: boolean;
}

export const usePasswordReset = () => {
    const [formData, setFormData] = useState({
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const criteria: PasswordCriteria = {
        minLength: formData.password.length >= 8,
        hasUppercase: /[A-Z]/.test(formData.password),
        hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password),
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const toggleVisibility = (field: "password" | "confirm") => {
        if (field === "password") setShowPassword((prev) => !prev);
        else setShowConfirmPassword((prev) => !prev);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!criteria.minLength || !criteria.hasUppercase || !criteria.hasSpecialChar) {
            alert("Please meet all password requirements.");
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log("Password reset successfully:", formData);
        setIsLoading(false);
        alert("Password reset successfully!");
    };

    return {
        formData,
        showPassword,
        showConfirmPassword,
        criteria,
        isLoading,
        handleChange,
        toggleVisibility,
        handleSubmit,
    };
};
