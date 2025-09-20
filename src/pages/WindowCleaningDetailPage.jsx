import React from 'react';
import { useNavigate } from 'react-router-dom';

const WindowCleaningDetailPage = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    alert('Booking form would open here. Thank you for your interest in our Window Cleaning service!');
  };

  const handleBackToServices = () => {
    navigate('/services');
  };

  return (
    <main className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6">Window Cleaning</h1>
          <img
            src="/our-services/laura-cleffmann-z3drmcczVTc-unsplash.jpg"
            alt="Window Cleaning Service"
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg mb-8"
          />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Let the sunshine in with our professional window cleaning services for crystal clear, streak-free windows.
          </p>
        </div>

        {/* Service Description */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Our Window Cleaning Service</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Clean windows do more than just improve your view—they enhance natural light, boost your property's appearance, and create a more pleasant living or working environment. Our professional window cleaning service delivers streak-free results on all types of windows, from standard residential to high-rise commercial buildings.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            Our trained technicians use professional-grade equipment and eco-friendly cleaning solutions to safely and effectively clean windows, frames, and sills. We're equipped to handle windows of all shapes, sizes, and heights, including those that are difficult to access.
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
                  <h3 className="text-lg font-semibold mb-2">Interior & Exterior Cleaning</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Thorough cleaning of both interior and exterior window surfaces for maximum clarity.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Frames & Sills</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Cleaning of window frames, tracks, and sills to remove dirt, dust, and debris.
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
                  <h3 className="text-lg font-semibold mb-2">Screen Cleaning</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Removal and cleaning of window screens to ensure clear views and proper airflow.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Hard-to-Reach Windows</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Specialized equipment for safely cleaning high or difficult-to-access windows.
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
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>search</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Assessment</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We evaluate your windows and determine the best cleaning approach for each type.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">2</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>build</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Preparation</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We prepare the area and set up equipment to ensure safe and efficient cleaning.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">3</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>cleaning_services</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Cleaning</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We use professional techniques and solutions for streak-free, sparkling clean windows.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Benefits of Our Window Cleaning Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">wb_sunny</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Enhanced Natural Light</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Clean windows allow more natural light, brightening your space and reducing energy costs.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">visibility</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Improved Views</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Enjoy unobstructed, crystal-clear views of the outdoors from your windows.
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">home</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Enhanced Curb Appeal</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Clean windows significantly improve the appearance of your property from the outside.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">update</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Extended Window Life</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Regular cleaning prevents etching and damage from environmental contaminants.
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

export default WindowCleaningDetailPage;