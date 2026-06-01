// components/Hero.jsx
import React from 'react';

const Hero = ({ theme }) => {
  const gradientText = {
    'cyan-white': 'from-cyan-300 to-white',
    'purple-pink': 'from-purple-300 via-pink-300 to-white',
    'blue-black': 'from-blue-300 via-indigo-300 to-white'
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="glass-card inline-block px-6 py-2 rounded-full mb-6 backdrop-blur-md">
          <span className="text-white/80 text-sm font-medium">✨ Glassmorphism Portfolio</span>
        </div>
        
        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r ${gradientText[theme]} bg-clip-text text-transparent mb-6 leading-tight`}>
          Frosted Glass<br />Design System
        </h1>
        
        <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Crafting immersive digital experiences with modern blur effects, gradient orbs, and smooth scroll animations. Fully responsive with theme persistence.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects" className="glass-card px-8 py-4 text-white font-semibold hover:scale-105 transition-all duration-300 inline-block backdrop-blur-md">
            Explore Projects →
          </a>
          <a href="#contact" className="px-8 py-4 text-white/80 border border-white/30 rounded-2xl hover:bg-white/10 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
            Get In Touch
          </a>
        </div>
        
        <div className="mt-20 flex justify-center gap-8 text-white/50 text-sm">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">20+</span>
            <span>Projects</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">15+</span>
            <span>Technologies</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">100%</span>
            <span>Responsive</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;