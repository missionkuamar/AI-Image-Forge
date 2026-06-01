// components/OrbitAnimation.jsx
import React from 'react';

export const OrbitPlanetAnimation = ({ duration, size, color }) => {
  // size values: 'Small', 'Medium', 'Large' -> emoji or visual representation
  const getPlanetEmoji = () => {
    if (size === 'Small') return '🪨';
    if (size === 'Large') return '🪐';
    return '🌍';
  };
  
  // Get planet size in pixels
  const getPlanetSize = () => {
    if (size === 'Small') return '24px';
    if (size === 'Large') return '36px';
    return '30px';
  };
  
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div 
        className="orbit absolute rounded-full border border-cyan-400/40" 
        style={{ 
          width: '140px', 
          height: '140px',
          border: '1px dashed rgba(0, 255, 255, 0.4)',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          animation: `spin ${duration}s linear infinite`
        }}
      >
        <div 
          className="planet-orbiter absolute rounded-full flex items-center justify-center text-lg shadow-lg"
          style={{
            backgroundColor: color,
            width: getPlanetSize(),
            height: getPlanetSize(),
            position: 'absolute',
            top: '-12px',
            left: 'calc(50% - 12px)',
            boxShadow: `0 0 12px ${color}`,
          }}
        >
          {getPlanetEmoji()}
        </div>
      </div>
      <style>{`
        @keyframes spin {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>
    </div>
  );
};