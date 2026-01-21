import React from 'react';

interface PlanTierProps {
    title: string;
    price: string;
    subtitle: string;
    features: string[];
    isPopular?: boolean;
    isCurrent?: boolean;
    colorTheme?: 'default' | 'gold' | 'platinum';
    onAction: () => void;
}

const PlanTierCard: React.FC<PlanTierProps> = ({ title, price, subtitle, features, isPopular, isCurrent, colorTheme = 'default', onAction }) => {
    const isPlatinum = colorTheme === 'platinum';
    const isGold = colorTheme === 'gold';

    const containerClasses = `
    rounded-[2rem] p-6 flex flex-col h-full relative group transition-all
    ${isPlatinum ? 'bg-surface-dark text-white border-2 border-primary shadow-3d scale-[1.02]' : 'bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}
    ${isGold ? 'border-yellow-200 dark:border-yellow-900/30 shadow-lg shadow-yellow-500/5' : ''}
  `;

    return (
        <div className={containerClasses}>
            {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    Most Popular
                </div>
            )}
            <div className="mb-4 pt-2">
                <h4 className="text-xl font-bold flex items-center gap-2">
                    {title}
                    {isGold && <span className="material-symbols-outlined text-yellow-500 text-xl">star</span>}
                    {isPlatinum && <span className="material-symbols-outlined text-primary-content text-xl">diamond</span>}
                </h4>
                <p className={`text-sm font-medium ${isPlatinum ? 'text-gray-400' : 'text-gray-500'}`}>{subtitle}</p>
            </div>
            <div className="flex items-end gap-1 mb-6">
                <span className="text-3xl font-black">{price}</span>
                {price !== 'Free' && <span className={`text-sm font-bold mb-1 ${isPlatinum ? 'text-gray-400' : 'text-gray-500'}`}>/mo</span>}
            </div>
            <ul className="flex flex-col gap-3 mb-8 flex-1">
                {features.map((feature, idx) => (
                    <li key={idx} className={`flex items-center gap-3 text-sm font-medium ${isPlatinum ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400'}`}>
                        <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                        {feature}
                    </li>
                ))}
            </ul>
            <button
                onClick={onAction}
                className={`w-full py-3 rounded-xl font-bold transition-colors ${isCurrent
                        ? 'bg-primary text-white shadow-button-3d active:shadow-button-3d-active active:translate-y-[4px]'
                        : isGold
                            ? 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-100 dark:hover:bg-yellow-900/40'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
            >
                {isCurrent ? 'Current Plan' : 'Switch Plan'}
            </button>
        </div>
    );
};

export default PlanTierCard;
