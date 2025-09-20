import React from 'react';
import { useNavigate } from 'react-router-dom';

const EventCleaningDetailPage = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    alert('Booking form would open here. Thank you for your interest in our Event Cleaning service!');
  };

  const handleBackToServices = () => {
    navigate('/services');
  };

  return (
    <main className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6">Event Cleaning</h1>
          <img
            src="/our-services/ben-rosett-nYugmV-SY6s-unsplash.jpg"
            alt="Event Cleaning Service"
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg mb-8"
          />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Ensure your event is flawless with our comprehensive pre and post-event cleaning services for all types of gatherings.
          </p>
        </div>

        {/* Service Description */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Our Event Cleaning Service</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Whether you're hosting a corporate conference, wedding, party, or any other special event, the cleanliness of your venue plays a crucial role in its success. Our event cleaning service provides comprehensive pre-event preparation and post-event cleanup to ensure your venue looks its best before guests arrive and returns to pristine condition after everyone leaves.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            Our experienced team understands the unique challenges and time-sensitive nature of event cleaning. We work efficiently to minimize disruption and deliver exceptional results, allowing you to focus on what matters most—making your event a memorable success.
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
                  <h3 className="text-lg font-semibold mb-2">Pre-Event Preparation</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Thorough cleaning of the venue before your event, including floors, surfaces, restrooms, and common areas.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">During Event Support</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Ongoing maintenance during your event to keep restrooms stocked and common areas tidy.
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
                  <h3 className="text-lg font-semibold mb-2">Post-Event Cleanup</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Comprehensive cleaning after your event, including trash removal, surface cleaning, and floor care.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Specialized Services</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Carpet cleaning, upholstery care, and other specialized services based on your event needs.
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
                We discuss your event details and create a customized cleaning plan based on your specific needs.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">2</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>celebration</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Execution</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                Our team performs pre-event cleaning, provides support during the event, and handles post-event cleanup.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">3</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>verified</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Final Check</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We conduct a final inspection to ensure the venue meets our high standards of cleanliness.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Benefits of Our Event Cleaning Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">star</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Impress Your Guests</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    A pristine venue creates a positive first impression and enhances your guests' experience.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">psychology</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Peace of Mind</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Focus on your event while we handle all cleaning details before, during, and after.
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">schedule</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Time-Saving</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Our efficient team saves you time and effort, allowing for quicker venue turnover.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">groups</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Professional Team</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Our experienced staff is trained to handle events of all sizes with discretion and efficiency.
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

export default EventCleaningDetailPage;