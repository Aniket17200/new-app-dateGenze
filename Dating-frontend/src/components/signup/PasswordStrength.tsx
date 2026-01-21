import React from "react";

const PasswordStrength: React.FC<{ strength: number }> = ({ strength }) => {
    const getStrengthColor = (index: number) => {
        if (strength > index) {
            if (strength <= 1) return "bg-accent";
            if (strength === 2) return "bg-yellow-400";
            return "bg-green-500";
        }
        return "bg-gray-100 dark:bg-gray-800";
    };

    return (
        <div className="flex gap-1 mt-2 px-3 opacity-80">
            {[0, 1, 2, 3].map((i) => (
                <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors duration-300 ${getStrengthColor(i)}`}
                />
            ))}
        </div>
    );
};

export default PasswordStrength;
