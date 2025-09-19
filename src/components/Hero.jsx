import React from 'react';

const Hero = ({ onOrderClick }) => {
  return (
    <section className="relative text-center text-white py-20 rounded-lg overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuByMcdHFfDrKHpwOErPB3xIfB9UzUcimDs4Bi8n0lmzik1675ZatJCt1zdd4_fVvZA9wZfkw_y77PC8gvQYdN-n8czZ_wuos3IXtUZPAGSSFg-tlDPdSGIkZwagmXf_dKoLhYi0k_zIuhI3xMWpfN5xHOoyK6iAaN7PpY4P47f7Nrnnz3EEgSHNaREWo70gKKzV1Pq2TTInQYYumRXP6iY-kdxax9zoOWl83UaQD2D8sIjRT_czfmq4ffaksVIbFaHNeKw-3T-o1-5y')"}}
      ></div>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Cleaner Living, Easier Life</h1>
        <p className="mb-8 max-w-2xl mx-auto">Professional Regular Cleaning Services for Your Home & Business. Book in Minutes.</p>
        <button
          className="bg-primary text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-opacity-90"
          onClick={onOrderClick}
        >
          Start Booking Now
        </button>
        <p className="mt-4 text-sm">Customer College Fadendor number Schedule voting Frontdole</p>
      </div>
    </section>
  );
};

export default Hero;