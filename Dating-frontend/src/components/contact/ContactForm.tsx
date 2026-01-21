import React, { useState } from 'react';

interface FormData {
    name: string;
    email: string;
    topic: string;
    message: string;
}

const ContactForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        topic: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log('Form Submitted:', formData);
        setIsSubmitting(false);
        setIsSent(true);
    };

    if (isSent) {
        return (
            <div className="glass-card rounded-[2.5rem] p-8 sm:p-10 shadow-xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-xl flex flex-col items-center justify-center text-center h-[600px] animate-fade-in">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-4xl text-green-600">check_circle</span>
                </div>
                <h3 className="text-2xl font-bold text-[#111318] dark:text-white mb-2">Message Sent!</h3>
                <p className="text-gray-500">We'll get back to you shortly.</p>
                <button onClick={() => setIsSent(false)} className="mt-8 text-primary font-bold hover:underline">Send another?</button>
            </div>
        );
    }

    return (
        <div className="glass-card rounded-[2.5rem] p-8 sm:p-10 shadow-xl bg-white/70 dark:bg-gray-800/60 backdrop-blur-xl relative overflow-hidden">
            {/* Decorative top gradient */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-purple-500 to-accent-red"></div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                    <label className="text-[#111318] dark:text-gray-200 text-sm font-bold ml-2">What's your name?</label>
                    <div className="relative">
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full rounded-full border-0 bg-white dark:bg-gray-900 py-4 px-6 text-[#111318] dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-primary shadow-sm"
                            placeholder="Your Name"
                            type="text"
                        />
                        <span className="material-symbols-outlined absolute right-5 top-1/2 -translate-y-1/2 text-gray-400">person</span>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-[#111318] dark:text-gray-200 text-sm font-bold ml-2">Where can we reach you?</label>
                    <div className="relative">
                        <input
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full rounded-full border-0 bg-white dark:bg-gray-900 py-4 px-6 text-[#111318] dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-primary shadow-sm"
                            placeholder="your.email@example.com"
                            type="email"
                        />
                        <span className="material-symbols-outlined absolute right-5 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-[#111318] dark:text-gray-200 text-sm font-bold ml-2">What's this about?</label>
                    <div className="relative">
                        <select
                            name="topic"
                            value={formData.topic}
                            onChange={handleChange}
                            required
                            className="w-full appearance-none rounded-full border-0 bg-white dark:bg-gray-900 py-4 px-6 text-[#111318] dark:text-white focus:ring-2 focus:ring-primary shadow-sm cursor-pointer"
                        >
                            <option disabled value="">Choose a topic...</option>
                            <option value="account">Account Issue</option>
                            <option value="billing">Billing & Premium</option>
                            <option value="feedback">Feedback / Suggestion</option>
                            <option value="love_story">Success Story ❤️</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">expand_more</span>
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-[#111318] dark:text-gray-200 text-sm font-bold ml-2">What's the tea? 🍵</label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="w-full rounded-[2rem] border-0 bg-white dark:bg-gray-900 py-4 px-6 text-[#111318] dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-primary shadow-sm resize-none h-32"
                        placeholder="Tell us everything..."
                    ></textarea>
                </div>

                <button
                    disabled={isSubmitting}
                    className="mt-2 w-full bg-primary hover:bg-primary-dark disabled:bg-gray-400 text-white font-bold py-4 rounded-full shadow-3d hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group"
                    type="submit"
                >
                    {isSubmitting ? (
                        <span>Sending...</span>
                    ) : (
                        <>
                            <span>Send Message</span>
                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-lg">send</span>
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default ContactForm;
