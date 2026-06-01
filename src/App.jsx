// src/App.jsx
import React from 'react';
import BentoGrid from './components/BentoGrid';
import ThemeToggle from './components/ThemeToggle';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <ThemeToggle />
      <BentoGrid />
      
      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm border-t border-gray-200 dark:border-gray-800 mt-12">
        <p>Bento Grid Portfolio • Inspired by Apple & Notion • Modern SaaS Design</p>
        <p className="mt-1">✨ Interactive widgets • Local storage theme • Fully responsive ✨</p>
      </footer>
    </div>
  );
}

export default App;