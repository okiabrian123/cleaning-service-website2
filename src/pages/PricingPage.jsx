import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PricingPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark min-h-screen">
      <div className="container mx-auto px-4">
        <Header />
        <main className="py-12">
          <h1 className="text-4xl font-bold text-center mb-12">Our Pricing Plans</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-200 dark:border-gray-700">
              <h3 className="text-2xl font-semibold mb-4">Basic</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-gray-600 dark:text-gray-300">/cleaning</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>1 Bathroom</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>1 Bedroom</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>Living Room</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>Kitchen</span>
                </li>
                <li className="flex items-center text-gray-400">
                  <span className="material-icons mr-2">cancel</span>
                  <span>Window Cleaning</span>
                </li>
              </ul>
              <button className="w-full bg-primary text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:bg-opacity-90">
                Select Plan
              </button>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 border-2 border-primary relative">
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                POPULAR
              </div>
              <h3 className="text-2xl font-semibold mb-4">Standard</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$89</span>
                <span className="text-gray-600 dark:text-gray-300">/cleaning</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>2 Bathrooms</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>2-3 Bedrooms</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>Living Room</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>Kitchen</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>Window Cleaning</span>
                </li>
              </ul>
              <button className="w-full bg-primary text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:bg-opacity-90">
                Select Plan
              </button>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-200 dark:border-gray-700">
              <h3 className="text-2xl font-semibold mb-4">Premium</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$129</span>
                <span className="text-gray-600 dark:text-gray-300">/cleaning</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>3+ Bathrooms</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>4+ Bedrooms</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>Living Room</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>Kitchen</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>Window Cleaning</span>
                </li>
                <li className="flex items-center">
                  <span className="material-icons text-primary mr-2">check_circle</span>
                  <span>Carpet Cleaning</span>
                </li>
              </ul>
              <button className="w-full bg-primary text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:bg-opacity-90">
                Select Plan
              </button>
            </div>
          </div>
          
          <div className="mt-16 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold mb-6 text-center">Commercial Cleaning</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 text-center">
              For offices, retail spaces, and other commercial properties, we offer customized cleaning solutions tailored to your specific needs.
            </p>
            <div className="text-center">
              <button className="bg-primary text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-opacity-90">
                Request Commercial Quote
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default PricingPage;