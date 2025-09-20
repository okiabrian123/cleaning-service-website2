import React from 'react';
import { useNavigate } from 'react-router-dom';

const OfficeCleaningDetailPage = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    alert('Booking form would open here. Thank you for your interest in our Office Cleaning service!');
  };

  const handleBackToServices = () => {
    navigate('/services');
  };

  return (
    <main className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6">Office Cleaning</h1>
          <img
            src="/our-services/nastuh-abootalebi-eHD8Y1Znfpk-unsplash.jpg"
            alt="Office Cleaning Service"
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg mb-8"
          />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Create a productive and professional work environment with our comprehensive office cleaning services.
          </p>
        </div>

        {/* Service Description */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Our Office Cleaning Service</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            A clean office is more than just aesthetically pleasing—it's essential for employee health, productivity, and creating a positive impression on clients and visitors. Our professional office cleaning service is designed to maintain a pristine work environment that supports your business success.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            We offer flexible cleaning schedules to minimize disruption to your operations, including after-hours and weekend services. Our trained professionals use commercial-grade equipment and eco-friendly cleaning products to deliver exceptional results while maintaining a healthy workplace.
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
                  <h3 className="text-lg font-semibold mb-2">Work Areas</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Dusting desks, cleaning surfaces, emptying trash bins, and sanitizing high-touch areas.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Common Areas</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Cleaning lobbies, hallways, break rooms, and conference rooms to maintain a professional appearance.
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
                  <h3 className="text-lg font-semibold mb-2">Restrooms</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Thorough cleaning and disinfection of toilets, sinks, mirrors, and restocking of supplies.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Floor Care</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Vacuuming carpets, mopping hard floors, and maintaining entrance matting.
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
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>assessment</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Assessment</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We evaluate your office space and create a customized cleaning plan based on your specific needs.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">2</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>cleaning_services</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Execution</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                Our professional team executes the cleaning plan with minimal disruption to your business operations.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">3</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>verified</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Quality Check</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We perform regular quality inspections to ensure consistent service excellence.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Benefits of Our Office Cleaning Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">trending_up</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Increased Productivity</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    A clean workspace improves employee focus and productivity by up to 15%.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">health_and_safety</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Reduced Sick Days</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Regular cleaning reduces germs and allergens, leading to fewer employee illnesses.
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">thumb_up</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Professional Image</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Make a positive impression on clients and visitors with a consistently clean office.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">savings</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Cost-Effective</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Regular maintenance extends the life of office furnishings and reduces replacement costs.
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

export default OfficeCleaningDetailPage;