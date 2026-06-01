// components/Skills.jsx
import React from 'react';

const Skills = ({ theme }) => {
  const skillCategories = [
    { name: 'Frontend', skills: ['React', 'Vue', 'Tailwind CSS', 'Framer Motion', 'TypeScript'] },
    { name: 'Backend', skills: ['Node.js', 'Python', 'GraphQL', 'PostgreSQL', 'Firebase'] },
    { name: 'Design Tools', skills: ['Figma', 'Adobe XD', 'Blender', 'Illustrator', 'After Effects'] }
  ];

  const skillLevels = [
    { name: 'UI/UX Design', percent: 90 },
    { name: 'React Ecosystem', percent: 88 },
    { name: 'Animation & GSAP', percent: 82 },
    { name: 'Responsive Dev', percent: 95 }
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Technical Arsenal</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-white/40 to-white/10 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Categories */}
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Core Expertise</h3>
            <div className="space-y-6">
              {skillCategories.map(cat => (
                <div key={cat.name}>
                  <h4 className="text-lg font-semibold text-white/90 mb-3">{cat.name}</h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map(skill => (
                      <span key={skill} className="px-3 py-1.5 rounded-xl bg-white/10 text-white/80 text-sm backdrop-blur-sm border border-white/10 hover:bg-white/20 transition">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Progress bars */}
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Proficiency Metrics</h3>
            <div className="space-y-6">
              {skillLevels.map(skill => (
                <div key={skill.name}>
                  <div className="flex justify-between text-white/80 mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span>{skill.percent}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full bg-gradient-to-r ${theme === 'cyan-white' ? 'from-cyan-400 to-teal-400' : theme === 'purple-pink' ? 'from-pink-400 to-purple-500' : 'from-blue-500 to-indigo-500'} transition-all duration-1000`} style={{ width: `${skill.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-white/50 text-sm">✨ Constantly learning • 5+ years hands-on • Open to new challenges</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;