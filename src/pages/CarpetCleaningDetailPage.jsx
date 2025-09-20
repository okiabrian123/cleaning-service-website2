import React from 'react';
import { useNavigate } from 'react-router-dom';

const CarpetCleaningDetailPage = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    alert('Booking form would open here. Thank you for your interest in our Carpet Cleaning service!');
  };

  const handleBackToServices = () => {
    navigate('/services');
  };

  return (
    <main className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6">Carpet Cleaning</h1>
          <img
            src="/our-services/j-m-iZr_OQeT6O4-unsplash (1).jpg"
            alt="Carpet Cleaning Service"
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg mb-8"
          />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Revitalize your carpets with our professional deep cleaning services that remove dirt, stains, and allergens.
          </p>
        </div>

        {/* Service Description */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Our Carpet Cleaning Service</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Carpets trap dust, allergens, and bacteria that regular vacuuming can't remove. Our professional carpet cleaning service uses advanced hot water extraction technology to deep clean your carpets, removing embedded dirt, stubborn stains, and allergens while extending the life of your flooring investment.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            Our certified technicians are trained to handle all types of carpets and upholstery, using eco-friendly cleaning solutions that are safe for children and pets. We not only clean your carpets but also apply protective treatments that help resist future staining and soiling.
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
                  <h3 className="text-lg font-semibold mb-2">Pre-Inspection</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Thorough assessment of carpet condition and identification of problem areas.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Pre-Treatment</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Application of specialized solutions to loosen dirt and break down stains.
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
                  <h3 className="text-lg font-semibold mb-2">Hot Water Extraction</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Deep cleaning using industry-leading equipment to remove dirt and allergens.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Protective Treatment</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Application of carpet protector to help resist future stains and soiling.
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
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>science</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Pre-Treatment</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We apply specialized cleaning solutions to break down dirt and stains.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">2</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>local_car_wash</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Deep Cleaning</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                Our hot water extraction process removes deep-seated dirt and allergens.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">3</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>air</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Drying & Finishing</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                We ensure proper drying and apply protective treatments for long-lasting results.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Benefits of Our Carpet Cleaning Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">health_and_safety</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Improved Air Quality</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Removes allergens, dust mites, and pollutants for healthier indoor air.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">update</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Extended Carpet Life</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Regular professional cleaning can extend the life of your carpets by years.
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">auto_fix_high</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Stain Removal</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Effectively removes tough stains that household cleaners can't handle.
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
                    We use environmentally safe cleaning products that are non-toxic and biodegradable.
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

export default CarpetCleaningDetailPage;