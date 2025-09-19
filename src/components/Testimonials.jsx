import React from 'react';

const Testimonials = () => {
  return (
    <section className="py-20">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <h2 className="text-3xl font-bold mb-8 md:mb-0">What Our Customers Say?</h2>
        <div className="flex space-x-2">
          <button className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600">
            <span className="material-icons">arrow_back</span>
          </button>
          <button className="bg-gray-200 dark:bg-gray-700 p-2 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600">
            <span className="material-icons">arrow_forward</span>
          </button>
        </div>
      </div>
      <div className="mt-8 grid md:grid-cols-2 gap-8">
        <div className="bg-card-light dark:bg-card-dark p-6 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
          <div className="flex items-center mb-4">
            <img 
              alt="Customer portrait" 
              className="w-12 h-12 rounded-full mr-4" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_ptV11qS7p7WCqrTYihdat2KnRPR7MNYCRomdPEpxQwKjAYU9-Ab81T8NjGD_U7EPN-3GAt9Zyp38KVWuEi0Jd6lLxhoB1LFsxzw4pDDNrNzOlhsXsrigAj1sqCMQ6lwoBrvnb5v9CGESay5qBU1HLmCsJcnvZXhW7dA6s75G2hTPKeg-cmIFaS1jYbSifOdZ2wc2r9WzIhUAdB5Dcn1abcFCS-FAFnfZ73tfzyU-bjB72VaEcQlf9HppOcIlwAc2DhQrE30rNC4q"
            />
            <div>
              <p className="font-semibold">Lauwrence Sara Nabil</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Service, Home Cleaning</p>
            </div>
          </div>
          <div className="flex text-yellow-400 mb-2">
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
            <span className="material-icons">star_half</span>
          </div>
        </div>
        <div className="bg-card-light dark:bg-card-dark p-6 rounded-lg shadow-lg border border-border-light dark:border-border-dark">
          <div className="flex items-center mb-4">
            <img 
              alt="Customer portrait" 
              className="w-12 h-12 rounded-full mr-4" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBkhFmFlAYziKWnUWSBod7YBg0s_ADy9wL9bgpOjeG-W-gO8y4Skqi44hRn5tjnQ6Ciiy-NHSx3HUlW-aGz7oRGnaSUMDvwUUkVD9LRpyK3lrkUNLBhh47fr6cdorMycVCJo9bDDwrg8Xze7BsiFFxJAaxp7XBJspOZ1eNOG2_6PJ3dHw_O2egqOM6Mxrpyv01sFNUPIQZ9EKyGl7AyMqhHb38KAU8fZlefYTt9aBzDjVAvB1Iwchbkk0z0DeKE5XBDguElPQipcXB"
            />
            <div>
              <p className="font-semibold">Euis Tita</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Technician, Service</p>
            </div>
          </div>
          <div className="flex text-yellow-400 mb-2">
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;