// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-soft-pink mt-20 py-10">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 mb-6">
          <div className="w-10 h-10 bg-primary-red rounded-full flex items-center justify-center">
            <span className="text-white font-bold">F</span>
          </div>
          <span className="text-dark-charcoal font-bold text-xl">FitFusion</span>
        </div>
        <p className="text-gray-600 text-lg">Made with ❤️ for fitness enthusiasts</p>
        <p className="text-sm text-gray-500 mt-4">© 2024 FitFusion — All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;