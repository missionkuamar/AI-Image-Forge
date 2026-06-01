// src/components/HeroBanner.jsx
import React from 'react';

const HeroBanner = () => {
  return (
    <section className="relative px-5 pt-16 pb-20 sm:pt-28 sm:pl-12 md:pt-36 overflow-hidden">
      <div className="max-w-2xl">
        <span className="text-primary-red font-semibold text-lg tracking-wide">🔥 FITNESS CLUB</span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-dark-charcoal mt-4 mb-4 leading-tight">
          Sweat, Smile <br />
          <span className="text-primary-red">& Repeat</span>
        </h1>
        <p className="text-gray-600 text-lg sm:text-xl font-alegreya mb-6">
          Check out the most effective exercises personalized to you
        </p>
        <a 
          href="#exercises" 
          className="inline-block bg-primary-red text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-600 transition shadow-lg"
        >
          Explore Exercises →
        </a>
      </div>
      
      <div className="absolute right-0 bottom-0 opacity-5 hidden lg:block">
        <span className="text-[200px] font-black text-primary-red">EXERCISE</span>
      </div>
      
      <div className="absolute right-0 bottom-0 w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] opacity-90">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path fill="#FF2625" d="M69.5,-65.1C86.9,-51.2,95.2,-25.6,91.9,-2.9C88.6,19.8,73.7,39.7,56.3,56.6C38.9,73.5,19.5,87.4,-2.9,90.3C-25.3,93.2,-50.6,85.1,-69.9,68.2C-89.2,51.3,-102.5,25.7,-99.8,2.3C-97.1,-21.1,-78.4,-42.2,-59.1,-56.1C-39.8,-70,-19.9,-76.7,1.9,-78.6C23.7,-80.5,52.1,-79,69.5,-65.1Z" transform="translate(100 100)" />
        </svg>
      </div>
    </section>
  );
};

export default HeroBanner;