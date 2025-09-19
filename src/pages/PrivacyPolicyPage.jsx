import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PrivacyPolicyPage = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark min-h-screen">
      <div className="container mx-auto px-4">
        <Header />
        <main className="py-12">
          <h1 className="text-4xl font-bold text-center mb-12">Privacy Policy</h1>
          
          <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Welcome to CLEAN SHINE. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
                </p>
              </section>
              
              <section>
                <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
                </p>
                <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-4">
                  <li>Identity Data: includes first name, last name, username or similar identifier.</li>
                  <li>Contact Data: includes billing address, delivery address, email address and phone numbers.</li>
                  <li>Transaction Data: includes details about payments to and from you and other details of products and services you have purchased from us.</li>
                  <li>Technical Data: includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
                  <li>Profile Data: includes your username and password, purchases or orders made by you, your interests, preferences, feedback and survey responses.</li>
                </ul>
              </section>
              
              <section>
                <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  We use the information we collect in the following ways:
                </p>
                <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-4">
                  <li>To provide and maintain our service</li>
                  <li>To process and fulfill your bookings and orders</li>
                  <li>To communicate with you about your bookings and our services</li>
                  <li>To improve, personalize and expand our website</li>
                  <li>To understand and analyze how you use our website</li>
                  <li>To develop new products, services, features and functionality</li>
                  <li>To contact you with updates, marketing materials and other information that may be of interest to you</li>
                </ul>
              </section>
              
              <section>
                <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure.
                </p>
              </section>
              
              <section>
                <h2 className="text-2xl font-semibold mb-4">Your Data Protection Rights</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  You have certain data protection rights. We aim to take reasonable steps to allow you to correct, amend, delete, or limit the use of your personal data.
                </p>
                <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mb-4">
                  <li>Access: You have the right to request copies of your personal data.</li>
                  <li>Rectification: You have the right to request correction of any inaccurate personal data we hold about you.</li>
                  <li>Erasure: You have the right to request that we erase your personal data in certain circumstances.</li>
                  <li>Restrict processing: You have the right to request that we restrict the processing of your personal data in certain circumstances.</li>
                  <li>Object to processing: You have the right to object to our processing of your personal data in certain circumstances.</li>
                </ul>
              </section>
              
              <section>
                <h2 className="text-2xl font-semibold mb-4">Changes to This Privacy Policy</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  We may update our privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date at the top of this privacy policy.
                </p>
              </section>
              
              <section>
                <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  If you have any questions about this privacy policy, please contact us:
                </p>
                <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
                  <li>By email: info@cleanshine.com</li>
                  <li>By visiting this page on our website: https://cleanshine.com/contact</li>
                  <li>By phone: 08112345678</li>
                </ul>
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;