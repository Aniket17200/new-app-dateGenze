import React from "react";

interface CriteriaItemProps {
    label: string;
    isValid: boolean;
}

const CriteriaItem: React.FC<CriteriaItemProps> = ({ label, isValid }) => {
    return (
        <label className="flex items-center gap-3 cursor-pointer group pointer-events-none">
            <div className="relative flex items-center justify-center size-5">
                <input
                    type="checkbox"
                    checked={isValid}
                    readOnly
                    className="peer appearance-none size-5 rounded-md border-2 border-slate-300 dark:border-slate-600 bg-transparent checked:bg-green-500 checked:border-green-500 transition-all"
                />
                <span className="material-symbols-outlined absolute text-white text-[14px] opacity-0 peer-checked:opacity-100 font-bold">
                    check
                </span>
            </div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                {label}
            </span>
        </label>
    );
};

export default CriteriaItem;
