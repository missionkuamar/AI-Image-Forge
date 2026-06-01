// components/FloatingOrbs.jsx
import React from 'react';

const FloatingOrbs = ({ theme }) => {
  const orbColors = {
    'cyan-white': ['from-cyan-300 to-cyan-500', 'from-teal-400 to-emerald-500', 'from-white/30 to-cyan-200'],
    'purple-pink': ['from-purple-500 to-purple-700', 'from-pink-400 to-rose-500', 'from-fuchsia-400 to-pink-600'],
    'blue-black': ['from-blue-400 to-indigo-600', 'from-sky-500 to-blue-700', 'from-indigo-500 to-purple-700']
  };

  return (
    <div className="fixed inset-0 -z-5 overflow-hidden pointer-events-none">
      <div className={`absolute top-[10%] left-[5%] w-64 h-64 rounded-full bg-gradient-to-r ${orbColors[theme][0]} opacity-30 blur-3xl animate-float`} style={{ animationDelay: '0s' }} />
      <div className={`absolute bottom-[15%] right-[8%] w-80 h-80 rounded-full bg-gradient-to-r ${orbColors[theme][1]} opacity-25 blur-3xl animate-float`} style={{ animationDelay: '1.5s', animationDuration: '8s' }} />
      <div className={`absolute top-[40%] right-[30%] w-56 h-56 rounded-full bg-gradient-to-r ${orbColors[theme][2]} opacity-20 blur-2xl animate-float`} style={{ animationDelay: '0.7s', animationDuration: '10s' }} />
      <div className={`absolute bottom-[30%] left-[20%] w-72 h-72 rounded-full bg-gradient-to-r ${orbColors[theme][0]} opacity-20 blur-3xl animate-pulse-slow`} />
    </div>
  );
};

export default FloatingOrbs;