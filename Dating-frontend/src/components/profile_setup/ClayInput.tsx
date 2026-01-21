import React from "react";

interface ClayInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

const ClayInput: React.FC<ClayInputProps> = ({ label, className = "", ...props }) => {
    return (
        <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-2">{label}</label>
            <input
                className={`w-full h-14 px-6 rounded-2xl text-slate-900 placeholder:text-slate-400 font-medium bg-white border-2 border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.03),0_0_0_1px_rgba(0,0,0,0.05)] transition-all focus:outline-none focus:border-primary focus:shadow-[0_4px_12px_rgba(19,91,236,0.15)] focus:-translate-y-0.5 text-lg ${className}`}
                {...props}
            />
        </div>
    );
};

export default ClayInput;
