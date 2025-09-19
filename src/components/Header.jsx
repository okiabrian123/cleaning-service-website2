import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="flex justify-between items-center py-6">
      <Link to="/" className="flex items-center space-x-2">
        <span className="material-icons text-primary text-4xl">water_drop</span>
        <span className="font-bold text-xl">CLEAN SHINE</span>
      </Link>
      <nav className="hidden md:flex items-center space-x-8">
        <Link className="hover:text-primary" to="/">Home</Link>
        <Link className="hover:text-primary" to="/services">Services</Link>
        <Link className="hover:text-primary" to="/pricing">Pricing</Link>
        <Link className="hover:text-primary" to="/about">About Us</Link>
        <Link className="hover:text-primary" to="/contact">Contact</Link>
      </nav>
      <Link className="bg-primary text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:bg-opacity-90" to="/">BOOK NOW</Link>
    </header>
  );
};

export default Header;