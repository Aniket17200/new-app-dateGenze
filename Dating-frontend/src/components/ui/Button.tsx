import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'ghost' | 'platinum';
    fullWidth?: boolean;
    children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    fullWidth = false,
    className = '',
    children,
    ...props
}) => {
    const baseStyles = "h-10 px-6 rounded-full text-sm font-bold transition-all duration-300 flex items-center justify-center";

    const variants = {
        primary: "bg-primary text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 hover:bg-blue-600",
        outline: "border-2 border-[#e5e7eb] text-[#111318] hover:border-primary hover:text-primary hover:bg-primary/5",
        ghost: "text-[#111318] hover:bg-slate-100",
        platinum: "border-2 border-accent-red/20 bg-accent-red/5 text-accent-red hover:bg-accent-red hover:text-white hover:border-accent-red hover:shadow-lg hover:shadow-red-500/30"
    };

    const widthClass = fullWidth ? 'w-full h-12' : '';

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
