import React from 'react';

const Services = () => {
  return (
    <section className="py-20">
      <h2 className="text-3xl font-bold text-center mb-4">Our Featured Services</h2>
      <div className="flex justify-center space-x-12 mb-12 text-gray-600 dark:text-gray-400">
        <div className="text-center">
          <span className="material-icons text-primary mb-2" style={{fontSize: '2.5rem'}}>groups</span>
          <p>Professional Staff<br/>& Effective Team</p>
        </div>
        <div className="text-center">
          <span className="material-icons text-primary mb-2" style={{fontSize: '2.5rem'}}>verified</span>
          <p>Tested Products<br/>& Regulated</p>
        </div>
        <div className="text-center">
          <span className="material-icons text-primary mb-2" style={{fontSize: '2.5rem'}}>thumb_up</span>
          <p>Eco-Friendly<br/>Process</p>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-lg overflow-hidden border border-border-light dark:border-border-dark">
          <img 
            alt="Living room interior" 
            className="w-full h-48 object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGw63Iif6lETACFqf1Dpw1oHACrs6tO4oZcXvcbsUnO7x8gJDlJHLkAMuX28rd9IXAxK66R9i8n-2JyIY54xABMus1iruVcc1MXIfMmFzh_tj0MTYl-wz_yfj2Jd7wJYJe8644Yj102yVL_WgnxcGWPdoYJLN-QrEhfZG7YASTt5Ad0zpv3YUwn0KJt4RYi0hL01Z1VGkKR7A9DXhDkcAoAzy7X2-VNl3j5yQVydKpwf8MZz4TgDxFfQN4kNZ8wb62wgoxPKu4Y65y"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">Regular Daily Cleaning</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Regular</p>
            <a className="text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors" href="#">View Details</a>
          </div>
        </div>
        <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-lg overflow-hidden border border-border-light dark:border-border-dark">
          <img 
            alt="Modern kitchen interior" 
            className="w-full h-48 object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4JJCOFlkpP54kohaUHtZ4TvtwtBgvuhLFEKdmyF3MSTdg-ZwuFz3-hM0bZjEtmjyMNhfPC-RLdK3wFKRBK_cWym9BpyJyZ2DTfcRAlg2AEyx8tQL5gqAazFn81bwomUUyymhnYkbfd_yZ3K9xiLGwuS2xAlMcHvKbxEIH93kIIuZboG6TuBICo8tep5RpbfKD_jJgR9uXpatC2_AGRsm1GCh5wSNIsqoWl6_sh_UcG0YuVp4QiEFCTeUUBGR8FsObJHY4A6lI-eSL"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">Kitchen Cleaning</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Expert team cleans the kitchen area thoroughly.</p>
            <a className="text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors" href="#">View Details</a>
          </div>
        </div>
        <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-lg overflow-hidden border border-border-light dark:border-border-dark">
          <img 
            alt="Sofa in a living room" 
            className="w-full h-48 object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoD9LO7DxgPomLFYrpaFgbYWCQhOH2CaIg6KTM57uz_2t2g9d3rofVger_qxPlrwpNzJcDNFzPGVHpaRP19FYY6ngXYymKxJDz1_fIFsyel8V4cxV6Tb8q9EiIMqghNn6W7Y-Z5YKKtu5_NSqfgB5VMZ3qAdm0oMeEFWblWLUBU2iiYKsZE3qKSNWIm9qe9dfzu6SODFUDyw1wgy1mUZYz4YlpgT-da2UhgmlYdLe5q8U4WNpyZtDYsjX_S8mo_SAfrPKSdcpL1TBc"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">Carpet & Sofa Cleaning</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Team cleans carpets & sofas carefully.</p>
            <a className="text-primary font-semibold border border-primary py-2 px-4 rounded-lg hover:bg-primary hover:text-white transition-colors" href="#">View Details</a>
          </div>
        </div>
      </div>
      <div className="text-center mt-8">
        <a className="text-primary font-semibold" href="#">Explore All Our Services</a>
      </div>
    </section>
  );
};

export default Services;