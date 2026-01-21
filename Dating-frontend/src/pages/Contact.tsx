import React from 'react';
import Navbar from '../components/Navbar';
import BackgroundElements from '../components/contact/BackgroundElements';
import ContactInfo from '../components/contact/ContactInfo';
import ContactForm from '../components/contact/ContactForm';
import QuickHelp from '../components/contact/QuickHelp';
import Footer from '../components/contact/Footer';


const Contact: React.FC = () => {
    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white antialiased overflow-x-hidden selection:bg-primary selection:text-white min-h-screen flex flex-col">
            <Navbar />

            {/* Main Content Area */}
            <main className="flex-grow flex flex-col items-center justify-center py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">

                <BackgroundElements />

                <div className="w-full max-w-[1200px] grid lg:grid-cols-2 gap-12 lg:gap-20 items-center z-10">
                    <ContactInfo />
                    <div className="w-full">
                        <ContactForm />
                    </div>
                </div>

                <QuickHelp />
            </main>

            <Footer />
        </div>
    );
};

export default Contact;
