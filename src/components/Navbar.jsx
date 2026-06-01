// components/Navbar.jsx
import React, { useState, useEffect } from 'react';

const Navbar = ({ theme, setTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ];

  const themes = [
    { id: 'cyan-white', name: 'Cyan + White', gradient: 'from-cyan-400 to-teal-400' },
    { id: 'purple-pink', name: 'Purple + Pink', gradient: 'from-purple-500 to-pink-500' },
    { id: 'blue-black', name: 'Blue + Black', gradient: 'from-blue-500 to-indigo-600' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent tracking-tight">
          GLASS<span className="text-white/80">PORT</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-white/80 hover:text-white transition-all duration-300 text-sm font-medium tracking-wide relative group">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-white/60 to-white/20 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          
          <div className="relative group">
            <button className="glass-card px-4 py-2 text-sm font-medium text-white backdrop-blur-md flex items-center gap-2">
              🎨 Theme
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div className="absolute right-0 mt-2 w-48 glass-card opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${theme === t.id ? 'bg-white/20 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${t.gradient}`}></div>
                    {t.name}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white text-2xl z-50 relative">
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="fixed top-0 left-0 w-full h-screen glass-card backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-8 md:hidden animate-in slide-in-from-top">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-white text-2xl font-light hover:scale-110 transition-transform">
                {link.name}
              </a>
            ))}
            <div className="flex gap-4 mt-8">
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => { setTheme(t.id); setMobileMenuOpen(false); }}
                  className={`w-10 h-10 rounded-full bg-gradient-to-r ${t.gradient} border-2 ${theme === t.id ? 'border-white scale-110' : 'border-white/30'}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;