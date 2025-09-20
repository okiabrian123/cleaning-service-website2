import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomeCleaningDetailPage = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    alert('Booking form would open here. Thank you for your interest in our Home Cleaning service!');
  };

  const handleBackToServices = () => {
    navigate('/services');
  };

  return (
    <main className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6">Home Cleaning</h1>
          <img
            src="/our-services/patrick-perkins-3wylDrjxH-E-unsplash.jpg"
            alt="Home Cleaning Service"
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg mb-8"
          />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Transform your living space with our comprehensive home cleaning services designed to make your home sparkle and shine.
          </p>
        </div>

        {/* Service Description */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Our Home Cleaning Service</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Our professional home cleaning service goes beyond simple dusting and vacuuming. We provide a thorough, top-to-bottom cleaning of your entire home, ensuring every corner is spotless and every surface shines. Our trained professionals use eco-friendly products and advanced techniques to deliver exceptional results.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            Whether you need regular maintenance cleaning or a deep clean for a special occasion, our team is equipped to handle homes of all sizes. We customize our approach based on your specific needs, ensuring your home receives the attention it deserves.
          </p>
        </div>

        {/* What's Included */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">What's Included</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Living Areas</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Dusting all surfaces, vacuuming carpets, mopping hard floors, cleaning furniture, and removing cobwebs.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Kitchen</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Cleaning countertops, sinks, appliances (exterior), cabinet fronts, and backsplashes.
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Bathrooms</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Disinfecting toilets, showers, tubs, and sinks; cleaning mirrors and fixtures; mopping floors.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Bedrooms</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Making beds, dusting furniture, cleaning nightstands, and vacuuming or mopping floors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Process */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">1</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>event_available</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Consultation</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We discuss your specific needs and create a customized cleaning plan for your home.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">2</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>cleaning_services</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Cleaning</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                Our professional team arrives on time and follows the customized plan with attention to detail.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">3</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>verified</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Inspection</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We perform a final walkthrough to ensure every area meets our high standards of cleanliness.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Benefits of Our Home Cleaning Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">health_and_safety</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Healthier Living Environment</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Reduce allergens, dust, and bacteria for a healthier home.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">schedule</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Time-Saving</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Reclaim your weekends and spend time on what matters most to you.
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">psychology</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Peace of Mind</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Enjoy coming home to a consistently clean and organized space.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">eco</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Eco-Friendly</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    We use sustainable products that are safe for your family and pets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
          <button
            onClick={handleBackToServices}
            className="px-6 py-3 border border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors"
          >
            Back to Services
          </button>
          <button
            onClick={handleBookNow}
            className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
          >
            Book Now
          </button>
        </div>
      </div>
    </main>
  );
};

export default HomeCleaningDetailPage;