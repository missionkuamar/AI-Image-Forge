// src/components/MouseLight.jsx
import React, { useEffect, useState } from 'react';

const MouseLight = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return (
    <div 
      className="fixed pointer-events-none z-20 transition-transform duration-100"
      style={{
        left: position.x - 150,
        top: position.y - 150,
        width: 300,
        height: 300,
        background: 'radial-gradient(circle, rgba(0,255,255,0.15) 0%, rgba(255,0,255,0.05) 50%, transparent 70%)',
        borderRadius: '50%',
      }}
    />
  );
};

export default MouseLight;