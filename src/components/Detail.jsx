// src/components/Detail.jsx
import React from 'react';

const Detail = ({ exerciseDetail }) => {
  const { name, gifUrl, bodyPart, target, equipment, description } = exerciseDetail;
  
  const details = [
    { label: 'Body Part', value: bodyPart, icon: '💪' },
    { label: 'Target Muscle', value: target, icon: '🎯' },
    { label: 'Equipment', value: equipment, icon: '🏋️' }
  ];
  
  return (
    <div className="flex flex-col lg:flex-row gap-8 items-center p-5 max-w-6xl mx-auto">
      <img src={gifUrl} alt={name} className="detail-image w-full lg:w-1/2 rounded-2xl" />
      
      <div className="flex-1 space-y-6">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-dark-charcoal capitalize">{name}</h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          {description || `${name} is an excellent exercise that targets your ${target}. 
          It helps build strength, improve endurance, and enhance overall fitness. 
          Perfect for anyone looking to level up their workout routine!`}
        </p>
        
        <div className="space-y-4 pt-4">
          {details.map((detail) => (
            <div key={detail.label} className="flex items-center gap-4">
              <div className="w-16 h-16 bg-soft-pink rounded-full flex items-center justify-center text-2xl">
                {detail.icon}
              </div>
              <div>
                <p className="text-sm text-gray-500">💪 {detail.label}</p>
                <p className="text-xl font-semibold text-dark-charcoal capitalize">{detail.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Detail;