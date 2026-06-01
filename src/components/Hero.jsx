import React, { useEffect, useRef } from 'react';

const Hero = ({ prefersReducedMotion }) => {
  const heroRef = useRef(null);
  
  useEffect(() => {
    if (!prefersReducedMotion && heroRef.current) {
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { width, height, left, top } = heroRef.current.getBoundingClientRect();
        const x = (clientX - left) / width;
        const y = (clientY - top) / height;
        
        const moveX = (x - 0.5) * 20;
        const moveY = (y - 0.5) * 20;
        
        heroRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
      };
      
      heroRef.current.addEventListener('mousemove', handleMouseMove);
      return () => {
        if (heroRef.current) {
          heroRef.current.removeEventListener('mousemove', handleMouseMove);
        }
      };
    }
  }, [prefersReducedMotion]);
  
  const animationClass = prefersReducedMotion ? 'opacity-100 translate-y-0' : 'animate-fade-up';
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Abstract geometric background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full border border-black/5"></div>
        <div className="absolute bottom-40 left-20 w-64 h-64 rounded-full border border-black/10"></div>
        <div className="absolute top-1/3 left-1/4 w-32 h-32 border border-black/5 rotate-45"></div>
      </div>
      
      <div 
        ref={heroRef}
        className="container-luxury text-center relative z-10 transition-transform duration-300 ease-out"
      >
        <div className={`space-y-6 md:space-y-8 ${animationClass}`} style={{ animationDelay: '0.1s' }}>
          <p className="text-xs md:text-sm uppercase tracking-super-wide text-black/50">
            The Future of Luxury
          </p>
          <h1 className="heading-1">
            Beyond<br />
            <span className="font-medium">Minimalism</span>
          </h1>
          <p className="body-text max-w-2xl mx-auto">
            Experience the perfect harmony of monochrome aesthetics and cutting-edge design.
            Where every detail speaks sophistication.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="btn-luxury">Explore Now</button>
            <button className="btn-luxury bg-black text-white hover:bg-white hover:text-black">
              Discover
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 ${
          prefersReducedMotion ? 'opacity-100' : 'animate-fade-in'
        }`} style={{ animationDelay: '0.6s' }}>
          <span className="text-[10px] uppercase tracking-wider text-black/40">Scroll</span>
          <div className="w-px h-12 bg-black/20"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;