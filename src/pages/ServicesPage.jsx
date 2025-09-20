import React from 'react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {

  return (
    <main className="py-12">
      <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col">
          <img
            src="/our-services/patrick-perkins-3wylDrjxH-E-unsplash.jpg"
            alt="Home Cleaning"
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <div className="text-primary mb-4">
            <span className="material-icons text-4xl">cleaning_services</span>
          </div>
          <h3 className="text-xl font-semibold mb-3">Home Cleaning</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">Comprehensive home cleaning services for all rooms and areas of your house.</p>
          <Link
            to="/services/home-cleaning"
            className="mt-auto text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors"
          >
            View Details
          </Link>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col">
          <img
            src="/our-services/nastuh-abootalebi-eHD8Y1Znfpk-unsplash.jpg"
            alt="Office Cleaning"
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <div className="text-primary mb-4">
            <span className="material-icons text-4xl">business</span>
          </div>
          <h3 className="text-xl font-semibold mb-3">Office Cleaning</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">Professional cleaning services for offices and commercial spaces.</p>
          <Link
            to="/services/office-cleaning"
            className="mt-auto text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors"
          >
            View Details
          </Link>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col">
          <img
            src="/our-services/michael-savin-LgW_3YF6wHE-unsplash.jpg"
            alt="Post-Construction Cleaning"
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <div className="text-primary mb-4">
            <span className="material-icons text-4xl">construction</span>
          </div>
          <h3 className="text-xl font-semibold mb-3">Post Construction Cleaning</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">Thorough cleaning after construction or renovation projects.</p>
          <Link
            to="/services/post-construction"
            className="mt-auto text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors"
          >
            View Details
          </Link>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col">
          <img
            src="/our-services/j-m-iZr_OQeT6O4-unsplash (1).jpg"
            alt="Carpet Cleaning"
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <div className="text-primary mb-4 flex justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="text-4xl text-primary">
              {/* Border */}
              <rect width="24" height="24" fill="transparent" stroke="currentColor" strokeWidth="1.5"/>
              
              {/* Inner border */}
              <rect x="2" y="2" width="20" height="20" fill="transparent" stroke="currentColor" strokeWidth="1"/>
              
              {/* Corner motifs */}
              <circle cx="4" cy="4" r="0.8" fill="currentColor"/>
              <circle cx="20" cy="4" r="0.8" fill="currentColor"/>
              <circle cx="4" cy="20" r="0.8" fill="currentColor"/>
              <circle cx="20" cy="20" r="0.8" fill="currentColor"/>
              
              {/* Center motif */}
              <circle cx="12" cy="12" r="1.5" fill="transparent" stroke="currentColor" strokeWidth="0.5"/>
              <circle cx="12" cy="12" r="0.5" fill="currentColor"/>
              
              {/* Side motifs */}
              <rect x="11.5" y="6" width="1" height="1" fill="currentColor"/>
              <rect x="11.5" y="17" width="1" height="1" fill="currentColor"/>
              <rect x="6" y="11.5" width="1" height="1" fill="currentColor"/>
              <rect x="17" y="11.5" width="1" height="1" fill="currentColor"/>
              
              {/* Simple fringe at bottom */}
              <g transform="translate(0,22)">
                <rect x="2.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="3.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="4.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="5.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="6.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="7.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="8.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="9.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="10.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="11.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="12.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="13.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="14.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="15.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="16.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="17.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="18.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="19.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
                <rect x="20.5" y="0" width="0.3" height="1.5" fill="currentColor"/>
              </g>
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-3">Carpet Cleaning</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">Professional carpet cleaning services to remove dirt, stains, and allergens.</p>
          <Link
            to="/services/carpet-cleaning"
            className="mt-auto text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors"
          >
            View Details
          </Link>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col">
          <img
            src="/our-services/laura-cleffmann-z3drmcczVTc-unsplash.jpg"
            alt="Window Cleaning"
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <div className="text-primary mb-4">
            <span className="material-icons text-4xl">window</span>
          </div>
          <h3 className="text-xl font-semibold mb-3">Window Cleaning</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">Streak-free window cleaning for residential and commercial properties.</p>
          <Link
            to="/services/window-cleaning"
            className="mt-auto text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors"
          >
            View Details
          </Link>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col">
          <img
            src="/our-services/ben-rosett-nYugmV-SY6s-unsplash.jpg"
            alt="Event Cleaning"
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <div className="text-primary mb-4">
            <span className="material-icons text-4xl">celebration</span>
          </div>
          <h3 className="text-xl font-semibold mb-3">Event Cleaning</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">Pre and post-event cleaning services for all types of events and venues.</p>
          <Link
            to="/services/event-cleaning"
            className="mt-auto text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ServicesPage;