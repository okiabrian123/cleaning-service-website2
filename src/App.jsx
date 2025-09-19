import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Process from './components/Process';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import OrderPopup from './components/OrderPopup';
import ServicesPage from './pages/ServicesPage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

function App() {
  const [isOrderPopupOpen, setIsOrderPopupOpen] = useState(false);

  const openOrderPopup = () => {
    setIsOrderPopupOpen(true);
  };

  const closeOrderPopup = () => {
    setIsOrderPopupOpen(false);
  };

  return (
    <Router>
      <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
        <Routes>
          <Route path="/" element={
            <>
              <div className="container mx-auto px-4">
                <Header />
                <main>
                  <Hero onOrderClick={openOrderPopup} />
                  <Process />
                  <Services />
                  <Testimonials />
                  <CTA onOrderClick={openOrderPopup} />
                </main>
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
