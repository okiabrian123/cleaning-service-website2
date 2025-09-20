import React from 'react';
import { useNavigate } from 'react-router-dom';

const PostConstructionDetailPage = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    alert('Booking form would open here. Thank you for your interest in our Post-Construction Cleaning service!');
  };

  const handleBackToServices = () => {
    navigate('/services');
  };

  return (
    <main className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6">Post-Construction Cleaning</h1>
          <img
            src="/our-services/michael-savin-LgW_3YF6wHE-unsplash.jpg"
            alt="Post-Construction Cleaning Service"
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg mb-8"
          />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Transform your construction site into a pristine, move-in ready space with our thorough post-construction cleaning services.
          </p>
        </div>

        {/* Service Description */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Our Post-Construction Cleaning Service</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Construction and renovation projects leave behind dust, debris, and residues that require specialized cleaning techniques. Our post-construction cleaning service is designed to transform your newly built or renovated space into a pristine, move-in ready environment. We tackle the tough cleaning challenges that regular cleaning services can't handle.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            Our experienced team is equipped with industrial-grade equipment and specialized cleaning solutions to remove construction dust, paint splatters, adhesive residues, and other debris. We follow a comprehensive cleaning process that ensures every surface is thoroughly cleaned and ready for occupancy or the next phase of your project.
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
                  <h3 className="text-lg font-semibold mb-2">Debris Removal</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Complete removal of construction debris, trash, and leftover materials from the site.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Dust Elimination</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Thorough dust removal from all surfaces, including walls, ceilings, and fixtures.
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
                  <h3 className="text-lg font-semibold mb-2">Surface Cleaning</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Cleaning of windows, countertops, cabinets, and other surfaces to remove construction residues.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">check_circle</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Final Touches</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Detailed cleaning of light fixtures, vents, and other hard-to-reach areas for a complete finish.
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
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>delete_sweep</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Rough Clean</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                Initial cleanup to remove large debris and prepare for detailed cleaning.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">2</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>cleaning_services</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Detailed Clean</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                Thorough cleaning of all surfaces, fixtures, and areas to remove dust and residues.
              </p>
            </div>
            
            <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
              <div className="flex relative justify-center items-center mb-6">
                <span className="text-8xl font-bold text-gray-300 dark:text-gray-600 mr-4 absolute left-0">3</span>
                <span className="material-icons text-primary" style={{fontSize: '4rem'}}>fact_check</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-center">Final Inspection</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                Quality check to ensure the space is move-in ready and meets our high standards.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">Benefits of Our Post-Construction Cleaning Service</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">schedule</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Faster Occupancy</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Speed up the move-in process with efficient, thorough cleaning services.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">health_and_safety</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Healthier Environment</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Remove construction dust and particles that can affect air quality and health.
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
                  <h3 className="text-lg font-semibold mb-2">Professional Finish</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Showcase your construction project with a pristine, professional appearance.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start mb-4">
                <div className="text-primary mr-3 mt-1">
                  <span className="material-icons">construction</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Specialized Equipment</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    We use industrial-grade tools and techniques designed specifically for post-construction cleanup.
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

export default PostConstructionDetailPage;