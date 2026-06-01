// components/PlanetCard.jsx
import React from 'react';
import { OrbitPlanetAnimation } from './OrbitAnimation';

const PlanetCard = ({ planet, isActive, onSelect, soundEnabled }) => {
  const { id, name, imageColor, orbitDuration, size, distance } = planet;

  return (
    <div
      onClick={onSelect}
      className={`relative backdrop-blur-md bg-white/5 rounded-2xl p-5 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:bg-white/10 border ${
        isActive ? 'border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.5)]' : 'border-white/20'
      }`}
    >
      {/* Orbit Animation Container */}
      <div className="relative flex justify-center items-center h-40 md:h-48 mb-4">
        <div className="absolute w-full h-full">
          <OrbitPlanetAnimation duration={orbitDuration} size={size} color={imageColor} />
        </div>
        {/* Central Sun Glow */}
        <div className="w-12 h-12 rounded-full bg-yellow-500/30 blur-md absolute"></div>
        <div className="w-6 h-6 rounded-full bg-amber-400/80 shadow-lg z-0"></div>
      </div>

      <h3 className="text-xl font-bold text-center tracking-wide">{name}</h3>
      <div className="flex justify-center gap-3 text-xs text-cyan-200/80 mt-2">
        <span>🌀 {orbitDuration}s orbit</span>
        <span>📏 {size}</span>
      </div>
      <p className="text-center text-white/60 text-sm mt-3 line-clamp-2">{planet.shortDesc}</p>
      
      {isActive && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center text-xs font-bold shadow-lg animate-pulse">
          ✦
        </div>
      )}
      <div className="mt-4 text-center text-[10px] uppercase tracking-wider text-white/40">
        {distance}
      </div>
    </div>
  );
};

export default PlanetCard;