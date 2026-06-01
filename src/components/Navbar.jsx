// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-5 py-4 sm:px-10 md:px-20 flex-wrap gap-4">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-10 h-10 bg-primary-red rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-xl">F</span>
        </div>
        <span className="text-dark-charcoal font-bold text-xl">FitFusion</span>
      </Link>
      
      <div className="flex gap-6 sm:gap-10 font-alegreya text-base sm:text-lg">
        <Link to="/" className="text-dark-charcoal hover:text-primary-red transition border-b-2 border-primary-red pb-1">
          Home
        </Link>
        <a href="#exercises" className="text-dark-charcoal hover:text-primary-red transition">
          Exercises
        </a>
      </div>
    </nav>
  );
};

export default Navbar;