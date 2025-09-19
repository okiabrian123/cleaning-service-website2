import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AboutPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark min-h-screen">
      <div className="container mx-auto px-4">
        <Header />
        <main className="py-12">
          <h1 className="text-4xl font-bold text-center mb-12">About Us</h1>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
              <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                CLEAN SHINE was founded with a simple mission: to provide exceptional cleaning services that make our clients' lives easier and their spaces healthier. What started as a small team of dedicated professionals has grown into a trusted cleaning service provider in the community.
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                With years of experience in the industry, we understand that a clean space is not just about appearance—it's about creating a healthy, productive environment where you can thrive. Whether it's your home or office, we treat every space with the care and attention it deserves.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                <div className="text-primary mb-4">
                  <span className="material-icons text-4xl">visibility</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  To be the most trusted cleaning service provider, known for our exceptional quality, reliability, and commitment to customer satisfaction.
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                <div className="text-primary mb-4">
                  <span className="material-icons text-4xl">lightbulb</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  To deliver outstanding cleaning services using eco-friendly products and practices, ensuring clean, healthy, and sustainable environments for our clients.
                </p>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-12">
              <h2 className="text-2xl font-semibold mb-6">Our Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="text-primary mb-3">
                    <span className="material-icons text-3xl">verified</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Quality</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    We never compromise on quality and attention to detail.
                  </p>
                </div>
                
                <div>
                  <div className="text-primary mb-3">
                    <span className="material-icons text-3xl">eco</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Sustainability</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    We use eco-friendly products and sustainable practices.
                  </p>
                </div>
                
                <div>
                  <div className="text-primary mb-3">
                    <span className="material-icons text-3xl">people</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Customer Focus</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Your satisfaction is our top priority.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-6">Our Team</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
                  <h3 className="text-lg font-semibold">Sarah Johnson</h3>
                  <p className="text-gray-600 dark:text-gray-300">Founder & CEO</p>
                </div>
                
                <div className="text-center">
                  <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
                  <h3 className="text-lg font-semibold">Michael Chen</h3>
                  <p className="text-gray-600 dark:text-gray-300">Operations Manager</p>
                </div>
                
                <div className="text-center">
                  <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
                  <h3 className="text-lg font-semibold">Emily Rodriguez</h3>
                  <p className="text-gray-600 dark:text-gray-300">Customer Service Lead</p>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default AboutPage;