import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Portfolio from '../components/Portfolio';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const PortfolioPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-canvas min-h-screen text-ink overflow-x-hidden">
            <Navbar />
            <main id="main" className="pt-24">
                <Portfolio />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
};

export default PortfolioPage;
