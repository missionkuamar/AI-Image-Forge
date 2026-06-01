import React, { useState } from 'react';
import VideoPreview from './VideoPreview';

const ProjectCard = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex-shrink-0 w-[280px] md:w-[320px] lg:w-[360px] transition-all duration-300 ease-out cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? 'scale(1.05) translateY(-8px)' : 'scale(1)',
        zIndex: isHovered ? 20 : 10,
        transition: 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94), z-index 0s'
      }}
    >
      <div className="bg-zinc-900 rounded-lg overflow-hidden shadow-2xl border border-zinc-800 group-hover:border-red-600 transition-colors duration-300">
        {/* Video/Image Preview */}
        <div className="relative h-[180px] md:h-[200px] overflow-hidden">
          <VideoPreview 
            src={project.videoPreview} 
            isHovered={isHovered} 
            thumbnail={project.thumbnail}
          />
          {/* Rating Badge */}
          <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-red-500 border border-red-500/30">
            ★ {project.rating}
          </div>
        </div>

        {/* Content Area - Expand on hover */}
        <div className="p-4 transition-all duration-300" style={{
          paddingBottom: isHovered ? '1.5rem' : '1rem'
        }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-red-500 font-semibold tracking-wider">{project.category}</span>
            <span className="text-xs text-gray-400">{project.year}</span>
          </div>
          <h3 className="text-white font-bold text-lg mb-2 tracking-tight">{project.title}</h3>
          
          {/* Description - Only visible on hover (expand effect) */}
          <div 
            className={`overflow-hidden transition-all duration-300 ${
              isHovered ? 'max-h-24 opacity-100 mt-2' : 'max-h-0 opacity-0'
            }`}
          >
            <p className="text-gray-300 text-sm leading-relaxed">{project.description}</p>
            <div className="flex gap-2 mt-3">
              <button className="bg-red-600 text-white text-xs px-3 py-1 rounded hover:bg-red-700 transition flex items-center gap-1">
                <span>▶</span> Watch
              </button>
              <button className="bg-gray-700 text-white text-xs px-3 py-1 rounded hover:bg-gray-600 transition">
                Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;