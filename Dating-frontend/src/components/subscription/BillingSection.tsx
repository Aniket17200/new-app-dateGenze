import React from 'react';
import type { BillingRecord, PaymentMethod } from '../../hooks/useSubscription';

interface Props {
    billingHistory: BillingRecord[];
    paymentMethods: PaymentMethod[];
}

const BillingSection: React.FC<Props> = ({ billingHistory, paymentMethods }) => {
    return (
        <>
            <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <span className="size-8 rounded-full bg-green-50 dark:bg-green-900/20 text-green-500 flex items-center justify-center">
                        <span className="material-symbols-outlined text-sm">credit_card</span>
                    </span>
                    Payment Methods
                </h3>
                <div className="flex flex-col gap-4">
                    {paymentMethods.map(pm => (
                        <div key={pm.id} className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-colors cursor-pointer group bg-gray-50 dark:bg-gray-800/30">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-8 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 flex items-center justify-center">
                                    {/* Simplified Icon */}
                                    <span className="material-symbols-outlined text-gray-600">credit_card</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-bold text-gray-900 dark:text-white capitalize">{pm.type} ending in {pm.last4}</span>
                                    <span className="text-xs text-gray-500 font-medium">Expires {pm.expiry}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                {pm.isDefault && <span className="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-[10px] font-bold uppercase rounded-md">Default</span>}
                                <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                                    <span className="material-symbols-outlined">delete</span>
                                </button>
                            </div>
                        </div>
                    ))}
                    <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-colors cursor-pointer group bg-white dark:bg-surface-dark">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-8 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 flex items-center justify-center">
                                <span className="material-symbols-outlined text-gray-400">add</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-gray-900 dark:text-white">Add Payment Method</span>
                                <span className="text-xs text-gray-500 font-medium">Credit card, PayPal, or Apple Pay</span>
                            </div>
                        </div>
                        <div className="size-8 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 group-hover:border-primary group-hover:text-primary transition-all">
                            <span className="material-symbols-outlined text-sm">chevron_right</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <span className="size-8 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center">
                        <span className="material-symbols-outlined text-sm">receipt_long</span>
                    </span>
                    Billing History
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100 dark:border-gray-800">
                                <th className="pb-3 text-xs font-bold text-gray-400 uppercase tracking-wide">Date</th>
                                <th className="pb-3 text-xs font-bold text-gray-400 uppercase tracking-wide">Description</th>
                                <th className="pb-3 text-xs font-bold text-gray-400 uppercase tracking-wide">Amount</th>
                                <th className="pb-3 text-xs font-bold text-gray-400 uppercase tracking-wide text-right">Status</th>
                                <th className="pb-3 text-xs font-bold text-gray-400 uppercase tracking-wide text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {billingHistory.map((record) => (
                                <tr key={record.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border-b border-gray-50 dark:border-gray-800/50">
                                    <td className="py-4 font-bold text-gray-900 dark:text-white">{record.date}</td>
                                    <td className="py-4 font-medium text-gray-600 dark:text-gray-300">{record.description}</td>
                                    <td className="py-4 font-bold text-gray-900 dark:text-white">{record.amount}</td>
                                    <td className="py-4 text-right">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                            <span className="size-1.5 rounded-full bg-green-500"></span>
                                            {record.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-right">
                                        <button className="text-gray-400 hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined text-lg">download</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="mt-4 text-center">
                        <button className="text-sm font-bold text-primary hover:text-blue-700 transition-colors">View all history</button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BillingSection;
