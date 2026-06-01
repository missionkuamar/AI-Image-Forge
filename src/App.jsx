import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import VehicleShowcase from './components/VehicleShowcase';
import Footer from './components/Footer';
import { loadPreference, savePreference } from './utils/localStorage';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  useEffect(() => {
    // Load user preference from localStorage
    const savedMotionPref = loadPreference('reducedMotion');
    if (savedMotionPref !== null) {
      setPrefersReducedMotion(savedMotionPref);
    } else {
      // Check system preference
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
    }
    
    // Trigger entrance animation after a tiny delay
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);
  
  const toggleReducedMotion = () => {
    const newValue = !prefersReducedMotion;
    setPrefersReducedMotion(newValue);
    savePreference('reducedMotion', newValue);
  };
  
  return (
    <div className={`min-h-screen bg-white ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-700`}>
      <Navigation 
        prefersReducedMotion={prefersReducedMotion} 
        onToggleMotion={toggleReducedMotion} 
      />
      <main>
        <Hero prefersReducedMotion={prefersReducedMotion} />
        <FeatureSection prefersReducedMotion={prefersReducedMotion} />
        <VehicleShowcase prefersReducedMotion={prefersReducedMotion} />
      </main>
      <Footer />
    </div>
  );
}

export default App;