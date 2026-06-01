import React, { useEffect } from 'react';
import HeroBanner from './components/HeroBanner';
import ProjectRow from './components/ProjectRow';
import { useLocalStorage } from './hooks/useLocalStorage';
import { defaultProjects } from './data/defaultProjects';
import { STORAGE_KEYS } from './utils/constants';

function App() {
  const [projects, setProjects] = useLocalStorage(STORAGE_KEYS.PROJECTS, defaultProjects);

  // Optional: Reset to default if needed (for demo)
  useEffect(() => {
    // You can add logic here to check for updates
    console.log('Projects loaded from localStorage');
  }, []);

  return (
    <div className="bg-black min-h-screen">
      {/* Cinematic Dark Theme Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-black via-zinc-900 to-black pointer-events-none -z-10" />
      
      {/* Main Content */}
      <main className="relative z-10 pb-16">
        <HeroBanner />
        
        {/* Featured Projects Row */}
        <ProjectRow title="FEATURED PROJECTS" projects={projects} />
        
        {/* Award Winners Row - Using same data with filter */}
        <ProjectRow 
          title="AWARD WINNERS" 
          projects={projects.filter(p => parseFloat(p.rating) >= 9.0)} 
        />
        
        {/* Latest Releases Row */}
        <ProjectRow 
          title="LATEST RELEASES" 
          projects={projects.filter(p => p.year === "2024")} 
        />
        
        {/* Footer */}
        <footer className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-zinc-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
            <div className="flex gap-6">
              <span className="hover:text-red-500 cursor-pointer transition">Terms of Use</span>
              <span className="hover:text-red-500 cursor-pointer transition">Privacy</span>
              <span className="hover:text-red-500 cursor-pointer transition">Contact</span>
            </div>
            <div className="flex gap-4">
              <i className="fab fa-instagram text-xl hover:text-red-500 transition cursor-pointer"></i>
              <i className="fab fa-twitter text-xl hover:text-red-500 transition cursor-pointer"></i>
              <i className="fab fa-vimeo text-xl hover:text-red-500 transition cursor-pointer"></i>
              <i className="fab fa-youtube text-xl hover:text-red-500 transition cursor-pointer"></i>
            </div>
            <p>© 2024 Cinematic Portfolio | All Rights Reserved</p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;