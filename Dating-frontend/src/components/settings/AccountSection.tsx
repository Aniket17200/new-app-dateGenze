import React from 'react';
import type { SettingsState } from '../../hooks/useSettings';

interface Props {
    account: SettingsState['account'];
    avatar?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}

const AccountSection: React.FC<Props> = ({ account, avatar, onChange }) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 100 }, (_, i) => currentYear - 18 - i);
    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="size-8 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">person</span>
                </span>
                Account Information
            </h3>
            <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="relative group cursor-pointer">
                        <div
                            className="size-24 rounded-full bg-gray-200 bg-cover bg-center border-4 border-white dark:border-surface-dark shadow-lg flex items-center justify-center"
                            style={{ backgroundImage: avatar ? `url("${avatar}")` : 'none' }}
                        >
                            {!avatar && <span className="material-symbols-outlined text-4xl text-gray-400">person</span>}
                        </div>
                        <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="material-symbols-outlined text-white">edit</span>
                        </div>
                    </div>
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Full Name</label>
                            <input name="fullName" onChange={onChange} className="w-full rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-primary focus:border-primary font-bold text-gray-900 dark:text-white transition-all hover:bg-white dark:hover:bg-gray-700" type="text" value={account.fullName} />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Display Name</label>
                            <input name="displayName" onChange={onChange} className="w-full rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-primary focus:border-primary font-bold text-gray-900 dark:text-white transition-all hover:bg-white dark:hover:bg-gray-700" type="text" value={account.displayName} placeholder={account.fullName} />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Birthday</label>
                            <div className="flex gap-2">
                                <select name="birthMonth" onChange={onChange} value={account.birthMonth} className="w-full rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-primary focus:border-primary font-medium text-gray-900 dark:text-white">
                                    {months.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                                <select name="birthDay" onChange={onChange} value={account.birthDay} className="w-24 rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-primary focus:border-primary font-medium text-gray-900 dark:text-white">
                                    {days.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                                <select name="birthYear" onChange={onChange} value={account.birthYear} className="w-28 rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-primary focus:border-primary font-medium text-gray-900 dark:text-white">
                                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="h-px bg-gray-100 dark:bg-gray-800"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Email Address</label>
                        <input name="email" onChange={onChange} className="w-full rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-primary focus:border-primary font-bold text-gray-900 dark:text-white" type="email" value={account.email} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Phone Number</label>
                        <input name="phone" onChange={onChange} className="w-full rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-primary focus:border-primary font-bold text-gray-900 dark:text-white" type="tel" value={account.phone} />
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Bio</label>
                    <textarea name="bio" onChange={onChange} className="w-full rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-primary focus:border-primary font-medium text-gray-900 dark:text-white resize-none" rows={4} value={account.bio}></textarea>
                    <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-gray-400">Keep it short and sweet.</span>
                        <span className="text-xs font-bold text-gray-400">{account.bio.length}/500</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountSection;
