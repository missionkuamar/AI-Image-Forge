import React, { useState, useEffect } from 'react';

const Navigation = ({ prefersReducedMotion, onToggleMotion }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navLinks = ['Vehicles', 'Energy', 'Charging', 'Discover'];
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
    }`}>
      <div className="container-luxury py-5 md:py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="text-xl md:text-2xl font-light tracking-super-wide hover:tracking-super-wide transition-all duration-300">
            LUXE
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="nav-link text-black/80 hover:text-black text-[11px] md:text-xs"
              >
                {link}
              </a>
            ))}
            <button
              onClick={onToggleMotion}
              className="text-black/60 hover:text-black text-xs uppercase tracking-wider transition-colors duration-300"
              aria-label="Toggle reduced motion"
            >
              {prefersReducedMotion ? 'Motion: Off' : 'Motion: On'}
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col space-y-1.5 p-2"
            aria-label="Menu"
          >
            <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-luxury ${
          isMobileMenuOpen ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
        }`}>
          <div className="flex flex-col space-y-4 pb-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="nav-link text-black text-base py-2 border-b border-black/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <button
              onClick={() => {
                onToggleMotion();
                setIsMobileMenuOpen(false);
              }}
              className="text-black/70 text-sm uppercase tracking-wider py-2 text-left"
            >
              {prefersReducedMotion ? 'Reduced Motion: ON' : 'Reduced Motion: OFF'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;