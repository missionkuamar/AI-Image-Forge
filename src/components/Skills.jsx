// src/components/Skills.jsx
import React from 'react';

const skills = [
  { name: 'REACT', level: 95, color: '#00ffff' },
  { name: 'NODE.JS', level: 90, color: '#00ffff' },
  { name: 'PYTHON', level: 85, color: '#ff00ff' },
  { name: 'THREE.JS', level: 80, color: '#00ffff' },
  { name: 'WEB3', level: 75, color: '#ff00ff' },
  { name: 'TAILWIND', level: 92, color: '#00ffff' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-black/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            // SYSTEM CAPABILITIES
          </span>
        </h2>
        <p className="text-center text-gray-400 mb-12">NEURAL NETWORK PROCESSING</p>
        
        <div className="max-w-3xl mx-auto space-y-6">
          {skills.map((skill, idx) => (
            <div key={idx} className="group">
              <div className="flex justify-between mb-2">
                <span className="text-cyan-400 font-mono">{skill.name}</span>
                <span className="text-gray-500">{skill.level}%</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg"
                  style={{
                    width: `${skill.level}%`,
                    background: `linear-gradient(90deg, ${skill.color}, ${skill.color === '#00ffff' ? '#ff00ff' : '#00ffff'})`,
                    boxShadow: `0 0 10px ${skill.color}`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {['AI Integration', 'Blockchain', '3D Graphics', 'UI/UX', 'DevOps', 'Cyber Security'].map((tag) => (
            <span key={tag} className="px-4 py-2 rounded-full border border-cyan-500/50 text-cyan-400 text-sm hover:bg-cyan-500/20 transition-all duration-300 hover:scale-105 cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;