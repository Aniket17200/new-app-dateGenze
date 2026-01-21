import React from "react";

interface GenderSelectProps {
    selected: string;
    onSelect: (gender: string) => void;
}

const GenderSelect: React.FC<GenderSelectProps> = ({ selected, onSelect }) => {
    const options = ["Man", "Woman", "Non-binary", "More Options"];

    return (
        <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 ml-2">I Identify As...</label>
            <div className="flex flex-wrap gap-3">
                {options.map((option) => (
                    <label key={option} className="cursor-pointer">
                        <input
                            type="radio"
                            name="gender"
                            className="peer sr-only"
                            checked={selected === option}
                            onChange={() => onSelect(option)}
                        />
                        <div className="h-12 px-6 rounded-full bg-slate-50 border border-slate-200 text-slate-600 font-bold flex items-center justify-center transition-all peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary peer-checked:shadow-lg hover:bg-slate-100 select-none">
                            {option}
                        </div>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default GenderSelect;
