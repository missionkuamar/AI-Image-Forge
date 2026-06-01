import React, { useRef } from 'react';
import ProjectCard from './ProjectCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ProjectRow = ({ title, projects }) => {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative group/row mb-12 md:mb-16">
      <div className="container mx-auto px-6 md:px-12 mb-4">
        <h2 className="text-white text-2xl md:text-3xl font-bold tracking-tight border-l-4 border-red-600 pl-4">
          {title}
        </h2>
      </div>
      
      <div className="relative">
        {/* Navigation Buttons */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-sm opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 disabled:opacity-0"
          aria-label="Scroll left"
        >
          <ChevronLeft size={28} />
        </button>
        
        <div 
          ref={scrollContainerRef}
          className="horizontal-scroll flex overflow-x-auto gap-4 md:gap-6 px-6 md:px-12 pb-6 scroll-smooth"
          style={{
            scrollbarWidth: 'thin',
            scrollBehavior: 'smooth'
          }}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        
        <button 
          onClick={() => scroll('right')}
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-sm opacity-0 group-hover/row:opacity-100 transition-opacity duration-300"
          aria-label="Scroll right"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
};

export default ProjectRow;