import React from 'react';
import SignupNavbar from '../components/signup/SignupNavbar';
import PhoneForm from '../components/signup/PhoneForm';
import HeroVisuals from '../components/signup/HeroVisuals';

const Signup: React.FC = () => {
    return (
        <div className="font-display bg-background-light dark:bg-background-dark min-h-screen flex flex-col antialiased overflow-x-hidden selection:bg-primary/20 selection:text-primary">
            <SignupNavbar />

            <main className="flex-grow flex items-center justify-center relative pt-24 pb-12 px-4 sm:px-8">
                <div className="max-w-[1280px] w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-center">
                    <PhoneForm />
                    <HeroVisuals />
                </div>
            </main>
        </div>
    );
};

export default Signup;
