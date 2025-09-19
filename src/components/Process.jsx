import React from 'react';

const Process = () => {
  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-12">Book Your Cleaning in 3 Easy Steps</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
          <div className="flex justify-center items-center mb-6">
            <span className="text-5xl font-bold text-gray-300 dark:text-gray-600 mr-4">1</span>
            <span className="material-icons text-primary" style={{fontSize: '4rem'}}>event_available</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Choose Service & Time</h3>
          <p className="mb-4 text-gray-600 dark:text-gray-400">Press the service button, fill in details, select a suitable schedule. Connects with Google Calendar.</p>
          <a className="text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors" href="#">View Details</a>
        </div>
        <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
          <div className="flex justify-center items-center mb-6">
            <span className="text-5xl font-bold text-gray-300 dark:text-gray-600 mr-4">2</span>
            <span className="material-icons text-primary" style={{fontSize: '4rem'}}>receipt_long</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Match & Confirm</h3>
          <p className="mb-4 text-gray-600 dark:text-gray-400">Our assistant will contact you for confirmation. Make sure all details are correct.</p>
          <p className="text-gray-600 dark:text-gray-400">Then confirm your booking is complete.</p>
        </div>
        <div className="bg-card-light dark:bg-card-dark p-8 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
          <div className="flex justify-center items-center mb-6">
            <span className="text-5xl font-bold text-gray-300 dark:text-gray-600 mr-4">3</span>
            <span className="material-icons text-primary" style={{fontSize: '4rem'}}>cottage</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Enjoy Your Clean Space</h3>
          <p className="mb-4 text-gray-600 dark:text-gray-400">Our professional team will come and make your space clean again. Done!</p>
        </div>
      </div>
      <div className="mt-12">
        <a className="bg-primary text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-opacity-90" href="#">Start Now</a>
      </div>
    </section>
  );
};

export default Process;