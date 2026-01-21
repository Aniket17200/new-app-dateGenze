import React from 'react';

interface InputGroupProps {
    id: string;
    name: string;
    type: string;
    label: string;
    placeholder: string;
    icon: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    isPassword?: boolean;
    isVisible?: boolean;
    onToggle?: () => void;
}

const InputGroup: React.FC<InputGroupProps> = ({
    id,
    name,
    type,
    label,
    placeholder,
    icon,
    value,
    onChange,
    isPassword,
    isVisible,
    onToggle,
}) => {
    const inputType = isPassword ? (isVisible ? "text" : "password") : type;

    return (
        <div className="space-y-1.5">
            <label
                className="text-[11px] font-bold text-gray-600 dark:text-gray-400 ml-3 uppercase tracking-wide"
                htmlFor={id}
            >
                {label}
            </label>
            <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                    <span className="material-symbols-outlined text-[20px]">{icon}</span>
                </div>
                <input
                    id={id}
                    name={name}
                    type={inputType}
                    value={value}
                    onChange={onChange}
                    className="w-full h-12 rounded-full border border-gray-200 bg-gray-50/50 dark:bg-gray-900/50 dark:border-gray-700 pl-11 pr-12 text-sm font-medium outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-gray-400 dark:text-white"
                    placeholder={placeholder}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={onToggle}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors cursor-pointer flex items-center"
                    >
                        <span className="material-symbols-outlined text-[20px]">
                            {isVisible ? "visibility" : "visibility_off"}
                        </span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default InputGroup;
