import React from 'react';
import AboutHero from '../components/about/AboutHero';
import CoreValues from '../components/about/CoreValues';
import FeaturesGrid from '../components/about/FeaturesGrid';
import MissionSection from '../components/about/MissionSection';
import CTASection from '../components/about/CTASection';
import Footer from '../components/about/Footer';
import Navbar from '../components/Navbar';

const About: React.FC = () => {
    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white transition-colors duration-200 overflow-x-hidden">
            <Navbar />
            <AboutHero />
            <CoreValues />
            <FeaturesGrid />
            <MissionSection />
            <CTASection />
            <Footer />
        </div>
    );
};

export default About;
