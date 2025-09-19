import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ServicesPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark min-h-screen">
      <div className="container mx-auto px-4">
        <Header />
        <main className="py-12">
          <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="text-primary mb-4">
                <span className="material-icons text-4xl">cleaning_services</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Home Cleaning</h3>
              <p className="text-gray-600 dark:text-gray-300">Comprehensive home cleaning services for all rooms and areas of your house.</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="text-primary mb-4">
                <span className="material-icons text-4xl">business</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Office Cleaning</h3>
              <p className="text-gray-600 dark:text-gray-300">Professional cleaning services for offices and commercial spaces.</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="text-primary mb-4">
                <span className="material-icons text-4xl">car_wash</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Carpet Cleaning</h3>
              <p className="text-gray-600 dark:text-gray-300">Deep cleaning for carpets and upholstery to remove stains and allergens.</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="text-primary mb-4">
                <span className="material-icons text-4xl">window</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Window Cleaning</h3>
              <p className="text-gray-600 dark:text-gray-300">Professional window cleaning for residential and commercial properties.</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="text-primary mb-4">
                <span className="material-icons text-4xl">construction</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Post-Construction</h3>
              <p className="text-gray-600 dark:text-gray-300">Thorough cleaning after construction or renovation projects.</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="text-primary mb-4">
                <span className="material-icons text-4xl">event</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Event Cleaning</h3>
              <p className="text-gray-600 dark:text-gray-300">Pre and post-event cleaning services for all types of events.</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default ServicesPage;