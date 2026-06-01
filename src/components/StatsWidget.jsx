// src/components/StatsWidget.jsx
import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const StatsWidget = () => {
  const [stats, setStats] = useLocalStorage('portfolio-stats', {
    projectsCompleted: 47,
    happyClients: 32,
    coffeeCups: 1248,
    yearsExperience: 5
  });

  const [animatedStats, setAnimatedStats] = useState(stats);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedStats(stats);
    }, 100);
    return () => clearTimeout(timer);
  }, [stats]);

  const statItems = [
    { key: 'projectsCompleted', label: 'Projects Completed', icon: 'fa-folder-open', color: 'from-blue-500 to-cyan-500' },
    { key: 'happyClients', label: 'Happy Clients', icon: 'fa-smile', color: 'from-green-500 to-emerald-500' },
    { key: 'coffeeCups', label: 'Coffee Cups', icon: 'fa-mug-hot', color: 'from-amber-500 to-orange-500' },
    { key: 'yearsExperience', label: 'Years Experience', icon: 'fa-calendar-alt', color: 'from-purple-500 to-pink-500' }
  ];

  return (
    <div className="grid grid-cols-2 gap-4 h-full">
      {statItems.map((item) => (
        <div key={item.key} className="bg-gradient-to-br ${item.color} p-4 rounded-xl text-white shadow-lg">
          <i className={`fas ${item.icon} text-2xl mb-2 opacity-90`}></i>
          <div className="text-2xl font-bold">
            {animatedStats[item.key].toLocaleString()}
          </div>
          <div className="text-xs opacity-90 mt-1">{item.label}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsWidget;