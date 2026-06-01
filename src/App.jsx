// src/App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Terminal from './components/Terminal';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import AnimatedBackground from './components/AnimatedBackground';
import MouseLight from './components/MouseLight';

function App() {
  const [terminalCompleted, setTerminalCompleted] = useState(false);
  const [theme, setTheme] = useState('purple');

  useEffect(() => {
    const saved = localStorage.getItem('terminalCompleted');
    if (saved) setTerminalCompleted(true);
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) setTheme(savedTheme);
  }, []);

  const handleTerminalComplete = () => {
    setTerminalCompleted(true);
    localStorage.setItem('terminalCompleted', 'true');
  };

  const toggleTheme = () => {
    const newTheme = theme === 'purple' ? 'blue' : 'purple';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  if (!terminalCompleted) {
    return <Terminal onComplete={handleTerminalComplete} />;
  }

  return (
    <div className={`relative min-h-screen ${theme === 'purple' ? 'theme-purple' : 'theme-blue'} scanline`}>
      <AnimatedBackground />
      <MouseLight />
      <Navbar toggleTheme={toggleTheme} theme={theme} />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="relative z-10 text-center py-6 text-gray-500 border-t border-cyan-500/20">
        <p className="text-sm">© 2024 CYBERPUNK DEV | SYSTEM ONLINE</p>
      </footer>
    </div>
  );
}

export default App;