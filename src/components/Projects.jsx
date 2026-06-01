// src/components/Projects.jsx
import React from 'react';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'NEURAL INTERFACE OS',
    description: 'A futuristic operating system concept with AI integration and holographic UI components.',
    tech: ['React', 'Three.js', 'WebGL', 'AI'],
    icon: '🧠',
  },
  {
    title: 'CRYPTO PULSE DASHBOARD',
    description: 'Real-time cryptocurrency tracking with neon visualizations and predictive analytics.',
    tech: ['Web3', 'D3.js', 'Socket.io', 'Node.js'],
    icon: '₿',
  },
  {
    title: 'HOLOGRAPHIC PORTFOLIO',
    description: 'Interactive 3D portfolio with mouse-follow effects and particle systems.',
    tech: ['Three.js', 'GSAP', 'Tailwind', 'Vite'],
    icon: '✨',
  },
  {
    title: 'CYBERPUNK CHATBOT',
    description: 'AI-powered chatbot with cyberpunk theme and natural language processing.',
    tech: ['Python', 'TensorFlow', 'Flask', 'React'],
    icon: '🤖',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            // NEURAL PROJECTS
          </span>
        </h2>
        <p className="text-center text-gray-400 mb-12">SYSTEM STATUS: ACTIVE</p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;