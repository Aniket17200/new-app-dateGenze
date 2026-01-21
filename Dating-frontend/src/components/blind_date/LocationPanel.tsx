import React from 'react';
import type { LocationOption } from '../../hooks/useBlindDateForm';

interface LocationPanelProps {
    locations: LocationOption[];
    selected: string;
    onSelect: (id: string) => void;
    onSubmit: () => void;
}

const LocationPanel: React.FC<LocationPanelProps> = ({ locations, selected, onSelect, onSubmit }) => {
    return (
        <section className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-6 border border-gray-100 dark:border-gray-700 shadow-3d h-full flex flex-col sticky top-28">
            {/* Header */}
            <div className="flex items-center justify-between mb-4 px-2 pt-2">
                <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-500 shadow-sm">
                        <span className="material-symbols-outlined">location_on</span>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Curated Spots</h3>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Downtown (2mi)</p>
                    </div>
                </div>
                <button className="size-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-sm">tune</span>
                </button>
            </div>

            {/* Map Preview */}
            <div className="w-full h-48 rounded-3xl bg-gray-100 dark:bg-gray-800 relative overflow-hidden mb-6 border border-gray-200 dark:border-gray-700 group cursor-pointer shadow-inner-dark">
                {/* Placeholder map patterns/gradients */}
                <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 opacity-60"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent dark:from-surface-dark/80"></div>

                {/* Animated Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-8 -translate-y-6 size-10 bg-primary rounded-full shadow-2xl border-4 border-white dark:border-gray-800 flex items-center justify-center text-white z-10 animate-bounce cursor-pointer hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-lg">local_cafe</span>
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45 transform origin-center"></div>
                </div>

                <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-black/50 backdrop-blur px-3 py-1.5 rounded-lg shadow-sm border border-gray-100 dark:border-gray-600">
                    <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">map</span> View Map
                    </span>
                </div>
            </div>

            {/* List */}
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto no-scrollbar pr-1 max-h-[500px]">
                {locations.map((loc) => {
                    const isSelected = selected === loc.id;
                    return (
                        <label key={loc.id} className="cursor-pointer group relative">
                            <input
                                type="radio"
                                name="location"
                                className="custom-radio peer sr-only"
                                checked={isSelected}
                                onChange={() => onSelect(loc.id)}
                            />
                            <div className={`flex items-start gap-4 p-4 rounded-3xl border-2 transition-all group-hover:-translate-y-1 group-hover:shadow-md ${isSelected
                                    ? 'border-primary bg-blue-50 dark:bg-primary/10'
                                    : 'border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600 bg-white dark:bg-surface-dark'
                                }`}>
                                <div className="size-16 rounded-2xl bg-cover bg-center shadow-inner flex-shrink-0" style={{ backgroundImage: `url('${loc.img}')` }}></div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-bold text-gray-900 dark:text-white truncate">{loc.name}</h4>
                                        <div className={`radio-circle size-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ml-2 ${isSelected ? 'border-primary bg-primary scale-110' : 'border-gray-300'}`}>
                                            {isSelected && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                        </div>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-0.5 font-medium truncate">{loc.desc}</p>
                                    <div className="flex gap-1 mt-2">
                                        <span className="text-[10px] font-bold text-orange-600 bg-orange-100 dark:bg-orange-900/30 px-1.5 py-0.5 rounded-md">{loc.rating}</span>
                                        <span className="text-[10px] font-bold text-gray-500 bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded-md">{loc.distance}</span>
                                    </div>
                                </div>
                            </div>
                        </label>
                    );
                })}
            </div>

            {/* Footer */}
            <div className="mt-4 pt-6 border-t border-gray-100 dark:border-gray-700">
                <div className="flex justify-between items-center mb-6 px-1">
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Total Deposit</span>
                        <span className="text-[10px] text-gray-400 font-medium">*Fully Refundable</span>
                    </div>
                    <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">$15.00</span>
                </div>
                <button onClick={onSubmit} className="w-full btn-press py-4 rounded-2xl bg-primary text-white font-bold text-lg shadow-button-3d shadow-primary/20 hover:bg-blue-600 transition-all flex items-center justify-center gap-3 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <span className="relative z-10">Schedule Blind Date</span>
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform relative z-10">arrow_forward</span>
                </button>
            </div>
        </section>
    );
};

export default LocationPanel;
