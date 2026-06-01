// components/Projects.jsx
import React from 'react';

const Projects = ({ theme }) => {
  const projects = [
    { title: 'NeoBank Dashboard', desc: 'Modern banking interface with glassmorphic elements and real-time analytics.', tags: ['React', 'Tailwind', 'Chart.js'], icon: '💳' },
    { title: 'Cosmic Weather App', desc: 'Weather forecasting with animated orbs and dynamic glass backgrounds based on conditions.', tags: ['Vue', 'GSAP', 'API'], icon: '🌤️' },
    { title: 'AI Image Gallery', desc: 'Frosted glass gallery with smooth scroll animations and local storage favorites.', tags: ['Next.js', 'Framer', 'AI'], icon: '🎨' },
    { title: 'Glass E-Commerce', desc: 'Product showcase with transparent cards, blur overlays and micro-interactions.', tags: ['Shopify', 'Tailwind', 'JS'], icon: '🛍️' }
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white/40 to-white/10 mx-auto rounded-full"></div>
          <p className="text-white/60 mt-4 max-w-lg mx-auto">Explore the blend of glassmorphism and modern web design</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="glass-card p-6 md:p-8 group cursor-pointer transition-all duration-500 hover:shadow-2xl">
              <div className="text-5xl mb-4">{project.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-white/60 mb-4 leading-relaxed">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/80 backdrop-blur-sm border border-white/10">{tag}</span>
                ))}
              </div>
              <button className="text-white/80 group-hover:text-white transition-all flex items-center gap-2 text-sm font-medium">
                View Case Study → 
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;