// src/components/Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="container mx-auto px-4 text-center">
        <div className="animate-float">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
              NEON KNIGHT
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-4">// FULL-STACK CYBERPUNK DEVELOPER</p>
          <p className="text-gray-500 max-w-2xl mx-auto mb-8">
            Building immersive digital experiences at the intersection of code and chaos.
            Specialized in futuristic UI, blockchain integration, and AI systems.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group relative px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold overflow-hidden transition-all duration-300 hover:scale-105">
              <span className="relative z-10">EXPLORE THE GRID</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            <button className="px-8 py-3 rounded-lg border-2 border-cyan-500 text-cyan-400 font-bold hover:bg-cyan-500/20 transition-all duration-300">
              DOWNLOAD RESUME
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-500 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;