import React from 'react';

interface InputFieldProps {
    id: string;
    name: string;
    label: string;
    type: string;
    placeholder: string;
    icon: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    showToggle?: boolean;
    isVisible?: boolean;
    onToggle?: () => void;
}

const InputField: React.FC<InputFieldProps> = ({
    id, name, label, type, placeholder, icon, value, onChange,
    showToggle, isVisible, onToggle
}) => {
    const inputType = showToggle ? (isVisible ? 'text' : 'password') : type;

    return (
        <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 ml-1" htmlFor={id}>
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
                    placeholder={placeholder}
                    className="w-full h-12 rounded-full border border-gray-200 bg-white dark:bg-gray-800 dark:border-gray-700 pl-11 pr-12 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-input transition-all placeholder:text-gray-400 dark:text-white"
                />
                {showToggle && (
                    <button
                        type="button"
                        onClick={onToggle}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors cursor-pointer flex items-center"
                    >
                        <span className="material-symbols-outlined text-[20px]">
                            {isVisible ? 'visibility' : 'visibility_off'}
                        </span>
                    </button>
                )}
            </div>
        </div>
    );
};

export default InputField;
