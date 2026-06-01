// src/components/Card.jsx
import React from 'react';

const Card = ({ size, title, children, icon, gradient, className = '' }) => {
  const sizeClasses = {
    small: 'col-span-1 row-span-1',
    medium: 'col-span-1 md:col-span-2 row-span-1',
    large: 'col-span-1 md:col-span-2 row-span-2',
    wide: 'col-span-1 md:col-span-3 row-span-1'
  };

  return (
    <div className={`${sizeClasses[size]} ${className} group`}>
      <div className="bento-card bento-card-hover h-full flex flex-col p-6">
        {gradient && (
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}></div>
        )}
        <div className="relative z-10 flex-1">
          <div className="flex items-center justify-between mb-4">
            {icon && (
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <i className={`fas ${icon} text-white text-xl`}></i>
              </div>
            )}
            {title && (
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{title}</h3>
            )}
          </div>
          <div className="text-gray-600 dark:text-gray-300">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;