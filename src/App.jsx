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
import HomeCleaningDetailPage from './pages/HomeCleaningDetailPage';
import OfficeCleaningDetailPage from './pages/OfficeCleaningDetailPage';
import CarpetCleaningDetailPage from './pages/CarpetCleaningDetailPage';
import WindowCleaningDetailPage from './pages/WindowCleaningDetailPage';
import PostConstructionDetailPage from './pages/PostConstructionDetailPage';
import EventCleaningDetailPage from './pages/EventCleaningDetailPage';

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
                <Header onOrderClick={openOrderPopup} />
                <main className='flex flex-col items-center'>
                  <Hero onOrderClick={openOrderPopup} />
                  <div className='max-w-[1200px]'>
                    <Process onOrderClick={openOrderPopup} />
                    <div className='container py-20'>
                      <h2 className="text-2xl font-bold text-start mb-7 lg:mb-0 ">Our Featured Services</h2>
                      <div className="flex justify-end space-x-12 text-gray-600 dark:text-gray-400">
                        <div className="text-center">
                          <span className="material-icons text-primary mb-2" style={{fontSize: '2.5rem'}}>groups</span>
                          <p>Professional Staff<br/>& Effective Team</p>
                        </div>
                        <div className="text-center">
                          <span className="material-icons text-primary mb-2" style={{fontSize: '2.5rem'}}>verified</span>
                          <p>Tested Products<br/>& Regulated</p>
                        </div>
                        <div className="text-center">
                          <span className="material-icons text-primary mb-2" style={{fontSize: '2.5rem'}}>thumb_up</span>
                          <p>Eco-Friendly<br/>Process</p>
                        </div>
                      </div>
                      <div className='flex flex-col  xl:flex-row justify-between items-start lg:items-stretch gap-8 lg:gap-6 py-8 lg:py-12'>
                        <div className='flex-1 max-w-none xl:max-w-[70%]'>
                          <Services />
                        </div>
                        <div className='flex-1 max-w-none xl:max-w-[30%] lg:pl-4'>
                          <Testimonials />
                        </div>
                      </div>

                    </div>

                  </div>
                  <CTA onOrderClick={openOrderPopup} />
                </main>
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/services" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <ServicesPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/pricing" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <PricingPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/about" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <AboutPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/contact" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <ContactPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/privacy-policy" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <PrivacyPolicyPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/services/home-cleaning" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <HomeCleaningDetailPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/services/office-cleaning" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <OfficeCleaningDetailPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/services/carpet-cleaning" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <CarpetCleaningDetailPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/services/window-cleaning" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <WindowCleaningDetailPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/services/post-construction" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <PostConstructionDetailPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
          <Route path="/services/event-cleaning" element={
            <>
              <div className="container mx-auto px-4">
                <Header onOrderClick={openOrderPopup} />
                <EventCleaningDetailPage />
                <Footer />
              </div>
              <OrderPopup isOpen={isOrderPopupOpen} onClose={closeOrderPopup} />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
