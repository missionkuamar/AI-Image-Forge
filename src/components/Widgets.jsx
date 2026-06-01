// src/components/Widgets.jsx
import React, { useState } from 'react';

const ProgressWidget = () => {
  const [progress, setProgress] = useState(75);
  
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-300">Monthly Goal</span>
        <span className="font-semibold text-gray-800 dark:text-white">{progress}%</span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <button 
        onClick={() => setProgress(Math.min(100, progress + 5))}
        className="w-full py-1 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors"
      >
        Boost +5%
      </button>
    </div>
  );
};

const WeatherWidget = () => {
  const [temperature, setTemperature] = useState(22);
  
  return (
    <div className="text-center">
      <i className="fas fa-sun text-yellow-500 text-4xl mb-2"></i>
      <div className="text-3xl font-bold text-gray-800 dark:text-white">{temperature}°C</div>
      <div className="text-sm text-gray-500 dark:text-gray-400">Sunny • San Francisco</div>
      <div className="flex justify-center gap-4 mt-2 text-xs text-gray-500">
        <span>💧 45%</span>
        <span>🌬️ 12 km/h</span>
      </div>
    </div>
  );
};

const QuoteWidget = () => {
  const quotes = [
    "Design is not just what it looks like. Design is how it works.",
    "The details are not the details. They make the design.",
    "Simplicity is the ultimate sophistication.",
    "Good design is obvious. Great design is transparent."
  ];
  const [quote, setQuote] = useState(quotes[0]);
  
  return (
    <div className="text-center">
      <i className="fas fa-quote-left text-gray-300 dark:text-gray-600 text-3xl mb-2"></i>
      <p className="text-sm text-gray-600 dark:text-gray-300 italic mb-2">"{quote}"</p>
      <button 
        onClick={() => setQuote(quotes[Math.floor(Math.random() * quotes.length)])}
        className="text-xs text-blue-500 hover:text-blue-600"
      >
        New Quote <i className="fas fa-sync-alt ml-1"></i>
      </button>
    </div>
  );
};

export { ProgressWidget, WeatherWidget, QuoteWidget };