// src/components/BodyPart.jsx
import React from 'react';

const BodyPart = ({ item, setBodyPart, bodyPart }) => {
  const isActive = bodyPart === item;
  
  return (
    <button
      onClick={() => setBodyPart(item)}
      className={`bodyPart-card w-[200px] sm:w-[230px] h-[200px] sm:h-[230px] flex flex-col items-center justify-center gap-6 rounded-2xl transition-all ${
        isActive ? 'border-t-4 border-primary-red shadow-lg bg-white' : 'bg-white shadow-md hover:shadow-lg'
      }`}
    >
      <div className="w-14 h-14 bg-primary-red/10 rounded-full flex items-center justify-center">
        <svg className="w-8 h-8 text-primary-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 6v12M16 6v12" />
        </svg>
      </div>
      <span className="text-xl font-bold text-dark-charcoal capitalize">{item}</span>
    </button>
  );
};

export default BodyPart;