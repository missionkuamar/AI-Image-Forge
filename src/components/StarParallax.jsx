// components/StarParallax.jsx
import React, { useEffect, useRef } from 'react';

const StarParallax = () => {
  const starsLayerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!starsLayerRef.current) return;
      const { clientX, clientY } = e;
      const moveX = (clientX / window.innerWidth - 0.5) * 15;
      const moveY = (clientY / window.innerHeight - 0.5) * 10;
      starsLayerRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Generate random stars for parallax effect
  const starCount = 180;
  const stars = Array.from({ length: starCount }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 3 + 1,
    opacity: Math.random() * 0.6 + 0.3,
    delay: Math.random() * 5,
  }));

  return (
    <div ref={starsLayerRef} className="fixed inset-0 -z-15 pointer-events-none transition-transform duration-100 ease-out">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1);}
          50% { opacity: 1; transform: scale(1.2);}
        }
        .animate-twinkle {
          animation: twinkle 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default StarParallax;