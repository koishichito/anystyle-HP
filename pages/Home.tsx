import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import PhotographerProfile from '../components/PhotographerProfile';
import StaffOgasawara from '../components/StaffOgasawara';
import PhotographySection from '../components/PhotographySection';
import AISection from '../components/AISection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import { useLocation } from 'react-router-dom';

const Home: React.FC = () => {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const element = document.querySelector(location.hash);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        } else {
            window.scrollTo(0, 0);
        }
    }, [location]);

    return (
        <div className="bg-canvas min-h-screen text-ink overflow-x-hidden">
            <Navbar />
            <main id="main">
                <Hero />
                <About />
                <PhotographerProfile />
                <StaffOgasawara />
                <PhotographySection />
                <AISection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
};

export default Home;
