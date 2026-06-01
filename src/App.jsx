// App.jsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import GalaxyBackground from './components/GalaxyBackground';
import PlanetCard from './components/PlanetCard';
import StarParallax from './components/StarParallax';
import SoundControls from './components/SoundControls';
import { planetsData } from './data/planetsData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Howl } from 'howler';

function App() {
  const [soundEnabled, setSoundEnabled] = useLocalStorage('space-sound-enabled', true);
  const [soundVolume, setSoundVolume] = useLocalStorage('space-sound-volume', 0.4);
  const [activePlanet, setActivePlanet] = useState(null);
  const soundRef = useRef(null);

  // Initialize space ambient sound
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Create ambient space sound using Howler
      soundRef.current = new Howl({
        src: ['https://assets.mixkit.co/music/preview/mixkit-deep-space-ambient-116.mp3'],
        loop: true,
        volume: soundEnabled ? soundVolume : 0,
        autoplay: false,
        html5: true,
      });

      // Attempt to autoplay after user interaction (browser policy)
      const enableAudio = () => {
        if (soundRef.current && soundEnabled && !soundRef.current.playing()) {
          soundRef.current.play();
        }
        window.removeEventListener('click', enableAudio);
        window.removeEventListener('touchstart', enableAudio);
      };
      window.addEventListener('click', enableAudio);
      window.addEventListener('touchstart', enableAudio);

      return () => {
        if (soundRef.current) {
          soundRef.current.unload();
        }
        window.removeEventListener('click', enableAudio);
        window.removeEventListener('touchstart', enableAudio);
      };
    }
  }, []);

  // Update sound volume/enabled dynamically
  useEffect(() => {
    if (soundRef.current) {
      if (soundEnabled) {
        soundRef.current.volume(soundVolume);
        if (!soundRef.current.playing()) {
          // Attempt to play on user gesture (handled by UI button or click)
          const resumePlay = () => {
            if (soundRef.current && !soundRef.current.playing()) {
              soundRef.current.play();
            }
            document.removeEventListener('click', resumePlay);
          };
          document.addEventListener('click', resumePlay);
        }
      } else {
        soundRef.current.volume(0);
      }
    }
  }, [soundEnabled, soundVolume]);

  const handleSoundToggle = useCallback((enabled) => {
    setSoundEnabled(enabled);
    if (soundRef.current) {
      if (enabled) {
        soundRef.current.volume(soundVolume);
        if (!soundRef.current.playing()) {
          soundRef.current.play();
        }
      } else {
        soundRef.current.volume(0);
      }
    }
  }, [soundVolume, setSoundEnabled]);

  const handleVolumeChange = useCallback((vol) => {
    setSoundVolume(vol);
    if (soundRef.current && soundEnabled) {
      soundRef.current.volume(vol);
    }
  }, [soundEnabled, setSoundVolume]);

  const handleSelectPlanet = (planet) => {
    setActivePlanet(planet.id === activePlanet ? null : planet.id);
    // Optional: play click sound effect (short beep)
    const clickSound = new Howl({
      src: ['https://assets.mixkit.co/sfx/preview/mixkit-tech-click-3136.mp3'],
      volume: 0.2,
    });
    if (soundEnabled) clickSound.play();
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden font-['Inter',sans-serif] text-white">
      {/* Galaxy Background Layer */}
      <GalaxyBackground />
      
      {/* Parallax Stars Layer */}
      <StarParallax />
      
      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-6 md:py-10">
        {/* Header with responsive layout */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-12 gap-4">
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-400 animate-pulse">
              🚀 SPACE EXPLORATION
            </h1>
            <p className="text-sm md:text-base text-cyan-100/80 mt-1">Journey through the cosmos • Orbit animations</p>
          </div>
          <SoundControls
            soundEnabled={soundEnabled}
            soundVolume={soundVolume}
            onToggle={handleSoundToggle}
            onVolumeChange={handleVolumeChange}
          />
        </header>

        {/* Info Panel - Dynamic active planet */}
        <div className="backdrop-blur-md bg-black/30 rounded-2xl border border-white/20 p-4 mb-10 transition-all duration-500">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs uppercase tracking-wider text-cyan-300">✨ Current Focus</span>
              {activePlanet ? (
                <h2 className="text-xl md:text-2xl font-semibold">
                  {planetsData.find(p => p.id === activePlanet)?.name} • Orbiting
                </h2>
              ) : (
                <h2 className="text-xl md:text-2xl font-semibold">Select a celestial body</h2>
              )}
            </div>
            <div className="text-sm bg-white/10 px-3 py-1 rounded-full">
              🎧 {soundEnabled ? 'Audio Transmission Live' : 'Silent Space'}
            </div>
          </div>
          {activePlanet && (
            <div className="mt-3 text-cyan-100 text-sm md:text-base border-t border-white/20 pt-3">
              {planetsData.find(p => p.id === activePlanet)?.description}
            </div>
          )}
        </div>

        {/* Floating Planets Grid with Orbit Animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {planetsData.map((planet) => (
            <PlanetCard
              key={planet.id}
              planet={planet}
              isActive={activePlanet === planet.id}
              onSelect={() => handleSelectPlanet(planet)}
              soundEnabled={soundEnabled}
            />
          ))}
        </div>

        {/* Footer note */}
        <footer className="mt-16 text-center text-xs text-white/40 border-t border-white/10 pt-6">
          <p>🌀 Parallax Stars • Floating Planets • Orbit Rotation Animation • Space Ambient Sound</p>
          <p className="mt-1">Preferences saved to localStorage • Fully Responsive Design</p>
        </footer>
      </div>
    </div>
  );
}

export default App;