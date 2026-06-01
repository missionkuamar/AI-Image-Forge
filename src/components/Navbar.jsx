// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';

const Navbar = ({ toggleTheme, theme }) => {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollTo = (section) => {
    setActive(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="text-2xl font-bold">
          <span className="text-cyan-400">&lt;/&gt;</span>
          <span className="text-purple-500 neon-text">CYBER</span>
          <span className="text-white">DEV</span>
        </div>
        
        <div className="hidden md:flex space-x-8">
          {['home', 'projects', 'skills', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`relative group ${active === item ? 'text-cyan-400' : 'text-gray-400'} hover:text-cyan-400 transition-colors duration-300`}
            >
              {item.toUpperCase()}
              <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400 transition-transform duration-300 ${active === item ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            </button>
          ))}
        </div>
        
        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded-lg border border-cyan-500 text-cyan-400 hover:bg-cyan-500/20 transition-all duration-300"
        >
          {theme === 'purple' ? '🔵 BLUE' : '🟣 PURPLE'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;