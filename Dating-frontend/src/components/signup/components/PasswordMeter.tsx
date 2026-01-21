import React from 'react';

const PasswordStrengthMeter: React.FC<{ strength: number }> = ({ strength }) => {
    return (
        <div className="flex gap-1 mt-2 px-1 opacity-80">
            {[1, 2, 3, 4].map((step) => {
                let colorClass = "bg-gray-100 dark:bg-gray-700";
                if (strength >= step) {
                    if (strength <= 2) colorClass = "bg-[#FF4B4B]"; // Red/Weak
                    else if (strength === 3) colorClass = "bg-yellow-400"; // Medium
                    else colorClass = "bg-green-500"; // Strong
                }

                return (
                    <div key={step} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${colorClass}`} />
                );
            })}
        </div>
    );
};

export default PasswordStrengthMeter;
