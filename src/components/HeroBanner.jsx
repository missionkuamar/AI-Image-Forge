import React, { useState, useEffect } from 'react';
import { Play, Info } from 'lucide-react';
import { HERO_CONTENT } from '../utils/constants';

const HeroBanner = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  return (
    <div className="relative h-[75vh] md:h-[85vh] w-full overflow-hidden mb-12">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          onLoadedData={() => setIsVideoLoaded(true)}
        >
          <source src={HERO_CONTENT.backgroundVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-12 lg:px-24 max-w-4xl">
        <div className="animate-fade-in">
          <span className="text-red-600 font-semibold text-sm md:text-base tracking-wider border-l-3 border-red-600 pl-3">
            FEATURED WORK
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mt-4 leading-tight">
            {HERO_CONTENT.title}
          </h1>
          <p className="text-red-500 font-medium text-sm md:text-base mt-2 tracking-wide">
            {HERO_CONTENT.subtitle}
          </p>
          <p className="text-gray-200 text-base md:text-lg mt-4 max-w-2xl leading-relaxed">
            {HERO_CONTENT.description}
          </p>
          <div className="flex gap-4 mt-6 md:mt-8">
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 md:px-8 py-2 md:py-3 rounded-md font-semibold text-sm md:text-base transition-all flex items-center gap-2 shadow-lg">
              <Play size={18} fill="white" /> {HERO_CONTENT.ctaText}
            </button>
            <button className="bg-gray-700/70 hover:bg-gray-700 text-white px-6 md:px-8 py-2 md:py-3 rounded-md font-semibold text-sm md:text-base transition-all flex items-center gap-2 backdrop-blur-sm">
              <Info size={18} /> More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;