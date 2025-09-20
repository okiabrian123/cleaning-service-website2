import React from 'react';

const CTA = ({ onOrderClick }) => {
  return (
    <section className="bg-primary w-[100%] text-white text-center py-16 my-20 rounded-lg">
      <h2 className="text-3xl font-bold mb-4">Ready for a Sparkling Clean Space Now?</h2>
      <p className="text-lg mb-8">Hassle-Free!</p>
      <button
        className="bg-white text-primary font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 mb-4"
        onClick={onOrderClick}
      >
        Book Now
      </button>
      <p>Have questions? Contact us at 0812-345-67890</p>
    </section>
  );
};

export default CTA;