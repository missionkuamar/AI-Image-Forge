import React, { useState } from 'react';

const vehicles = [
  {
    id: 1,
    name: 'LUXE SEDAN',
    tagline: 'Electric. Effortless. Elegant.',
    price: 'Starting at $89,990',
    range: '405 mi',
    topSpeed: '200 mph',
    image: '/hero-bg.jpg', // Placeholder - replace with actual image
  },
  {
    id: 2,
    name: 'LUXE COUPE',
    tagline: 'Performance redefined.',
    price: 'Starting at $129,990',
    range: '350 mi',
    topSpeed: '220 mph',
    image: '/hero-bg.jpg',
  },
  {
    id: 3,
    name: 'LUXE SUV',
    tagline: 'Space meets sophistication.',
    price: 'Starting at $99,990',
    range: '375 mi',
    topSpeed: '180 mph',
    image: '/hero-bg.jpg',
  },
];

const VehicleShowcase = ({ prefersReducedMotion }) => {
  const [activeVehicle, setActiveVehicle] = useState(0);
  
  return (
    <section className="py-24 md:py-32 bg-black text-white">
      <div className="container-luxury">
        <div className={`text-center mb-16 md:mb-20 ${prefersReducedMotion ? 'opacity-100' : 'animate-fade-up'}`}>
          <p className="text-xs uppercase tracking-super-wide text-white/40 mb-4">The Collection</p>
          <h2 className="heading-2 text-white">
            Monochrome<br />Masterpieces
          </h2>
        </div>
        
        {/* Vehicle Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12 md:mb-16 border-b border-white/10">
          {vehicles.map((vehicle, idx) => (
            <button
              key={vehicle.id}
              onClick={() => setActiveVehicle(idx)}
              className={`px-6 md:px-8 py-3 text-sm uppercase tracking-wider transition-all duration-300 ${
                activeVehicle === idx
                  ? 'text-white border-b-2 border-white'
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              {vehicle.name}
            </button>
          ))}
        </div>
        
        {/* Active Vehicle Content */}
        <div className={`transition-all duration-700 ease-luxury ${
          !prefersReducedMotion ? 'animate-scale-in' : ''
        }`}>
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Image Placeholder - In production, replace with actual images */}
            <div className="aspect-[4/3] bg-white/5 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/5 to-white/0"></div>
              <span className="text-white/20 text-sm uppercase tracking-wider">Vehicle Image</span>
            </div>
            
            {/* Details */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight">
                  {vehicles[activeVehicle].name}
                </h3>
                <p className="text-white/60 text-lg mt-2">
                  {vehicles[activeVehicle].tagline}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 py-6 border-y border-white/10">
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Range</p>
                  <p className="text-2xl font-light">{vehicles[activeVehicle].range}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Top Speed</p>
                  <p className="text-2xl font-light">{vehicles[activeVehicle].topSpeed}</p>
                </div>
              </div>
              
              <div>
                <p className="text-white/60 text-sm uppercase tracking-wider mb-2">Pricing</p>
                <p className="text-3xl font-light">{vehicles[activeVehicle].price}</p>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="btn-luxury border-white text-white hover:bg-white hover:text-black">
                  Order Now
                </button>
                <button className="btn-luxury bg-white text-black hover:bg-transparent hover:text-white">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Specs Bar */}
        <div className={`mt-20 pt-12 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center ${
          !prefersReducedMotion ? 'animate-fade-up' : ''
        }`} style={{ animationDelay: '0.3s' }}>
          <div>
            <p className="text-white/40 text-xs uppercase tracking-wider">Zero Emissions</p>
            <p className="text-xl font-light mt-2">100% Electric</p>
          </div>
          <div>
            <p className="text-white/40 text-xs uppercase tracking-wider">Charging</p>
            <p className="text-xl font-light mt-2">15 min for 200 mi</p>
          </div>
          <div>
            <p className="text-white/40 text-xs uppercase tracking-wider">Warranty</p>
            <p className="text-xl font-light mt-2">8 years / 120k mi</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehicleShowcase;