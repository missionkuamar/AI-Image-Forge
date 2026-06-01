// src/components/ProjectCard.jsx
import React, { useState } from 'react';

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl blur-xl transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
      
      <div className="relative bg-black/50 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500 transition-all duration-300 h-full">
        <div className="text-5xl mb-4">{project.icon}</div>
        
        <h3 className="text-xl font-bold text-cyan-400 mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-4">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((tech, idx) => (
            <span key={idx} className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
              {tech}
            </span>
          ))}
        </div>
        
        <div className={`mt-4 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
          <button className="text-cyan-400 text-sm hover:text-purple-400 transition-colors">
            VIEW PROJECT →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;