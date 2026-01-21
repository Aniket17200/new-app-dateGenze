import React from "react";

interface PasswordInputProps {
    label: string;
    name: string;
    value: string;
    placeholder: string;
    showPassword: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onToggle: () => void;
    icon: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
    label,
    name,
    value,
    placeholder,
    showPassword,
    onChange,
    onToggle,
    icon,
}) => {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-slate-900 dark:text-white text-sm font-bold leading-normal">
                {label}
            </label>
            <div className="relative flex items-center group">
                <span className="material-symbols-outlined absolute left-4 text-slate-400 group-focus-within:text-primary transition-colors">
                    {icon}
                </span>
                <input
                    name={name}
                    value={value}
                    onChange={onChange}
                    type={showPassword ? "text" : "password"}
                    className="w-full h-12 pl-12 pr-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-base"
                    placeholder={placeholder}
                />
                <button
                    type="button"
                    onClick={onToggle}
                    className="absolute right-0 top-0 h-full px-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors flex items-center"
                >
                    <span className="material-symbols-outlined text-[20px]">
                        {showPassword ? "visibility" : "visibility_off"}
                    </span>
                </button>
            </div>
        </div>
    );
};

export default PasswordInput;
