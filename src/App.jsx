// App.jsx
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import FloatingOrbs from './components/FloatingOrbs';

const App = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('glassmorph-theme');
    return saved || 'purple-pink';
  });

  useEffect(() => {
    localStorage.setItem('glassmorph-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const themeColors = {
    'cyan-white': 'from-cyan-400/30 via-teal-500/20 to-white/10',
    'purple-pink': 'from-purple-600/40 via-pink-500/30 to-rose-400/20',
    'blue-black': 'from-blue-600/50 via-indigo-900/40 to-black/30'
  };

  return (
    <div className={`relative min-h-screen w-full overflow-x-hidden transition-all duration-700 ${theme === 'blue-black' ? 'bg-black' : 'bg-gray-950'}`}>
      <div className="fixed inset-0 -z-10">
        <div className={`absolute inset-0 bg-gradient-to-br ${themeColors[theme]} opacity-70`} />
        <div className="absolute inset-0 backdrop-blur-[100px]" />
      </div>
      
      <FloatingOrbs theme={theme} />
      <Navbar theme={theme} setTheme={setTheme} />
      <main className="relative z-10">
        <Hero theme={theme} />
        <Projects theme={theme} />
        <Skills theme={theme} />
        <Contact theme={theme} />
      </main>
    </div>
  );
};

export default App;