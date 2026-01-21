import { useState } from 'react';

export interface BillingRecord {
    id: string;
    date: string;
    description: string;
    amount: string;
    status: 'Paid' | 'Pending' | 'Failed';
}

export interface PaymentMethod {
    id: string;
    type: 'visa' | 'mastercard' | 'paypal';
    last4: string;
    expiry: string;
    isDefault: boolean;
}

const MOCK_BILLING: BillingRecord[] = [
    { id: '1', date: 'Mar 12, 2024', description: 'Spark Platinum - Monthly', amount: '$29.99', status: 'Paid' },
    { id: '2', date: 'Feb 12, 2024', description: 'Spark Platinum - Monthly', amount: '$29.99', status: 'Paid' },
    { id: '3', date: 'Jan 12, 2024', description: 'Spark Gold - Monthly', amount: '$14.99', status: 'Paid' },
];

const MOCK_PAYMENT: PaymentMethod[] = [
    { id: '1', type: 'visa', last4: '4242', expiry: '12/26', isDefault: true }
];

export const useSubscription = () => {
    const [currentPlan, setCurrentPlan] = useState<'free' | 'gold' | 'platinum'>('platinum');
    const [billingHistory, setBillingHistory] = useState<BillingRecord[]>(MOCK_BILLING);
    const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(MOCK_PAYMENT);

    const changePlan = (plan: 'free' | 'gold' | 'platinum') => {
        // Logic to call API would go here
        console.log(`Switching to ${plan} plan`);
        setCurrentPlan(plan);
    };

    const removePaymentMethod = (id: string) => {
        setPaymentMethods(prev => prev.filter(pm => pm.id !== id));
    };

    return {
        currentPlan,
        billingHistory,
        paymentMethods,
        changePlan,
        removePaymentMethod
    };
};
