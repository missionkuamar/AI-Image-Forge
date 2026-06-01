// src/components/BentoGrid.jsx
import React from 'react';
import Card from './Card';
import StatsWidget from './StatsWidget';
import SocialPreview from './SocialPreview';
import { ProgressWidget, WeatherWidget, QuoteWidget } from './Widgets';

const BentoGrid = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          Bento Portfolio
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">Modern SaaS Inspired Grid</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-min">
        {/* Profile Card - Small */}
        <Card size="small" icon="fa-user" gradient="from-blue-400 to-purple-400">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-3">
              <span className="text-3xl font-bold text-white">JD</span>
            </div>
            <h4 className="font-semibold text-gray-800 dark:text-white">John Doe</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">Full Stack Developer</p>
            <div className="flex justify-center gap-3 mt-3">
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <i className="fab fa-github"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
        </Card>

        {/* Stats Widget - Medium */}
        <Card size="medium" title="Key Stats" icon="fa-chart-line">
          <StatsWidget />
        </Card>

        {/* Progress Widget - Small */}
        <Card size="small" title="Progress" icon="fa-tasks">
          <ProgressWidget />
        </Card>

        {/* Weather Widget - Small */}
        <Card size="small" title="Weather" icon="fa-cloud-sun">
          <WeatherWidget />
        </Card>

        {/* Quote Widget - Small */}
        <Card size="small" title="Inspiration" icon="fa-quote-right">
          <QuoteWidget />
        </Card>

        {/* Social Previews - Medium x2 */}
        <Card size="medium" title="Social Presence" icon="fa-hashtag">
          <div className="space-y-3">
            <SocialPreview 
              platform="Twitter" 
              username="johndoe" 
              followers={12456} 
              icon="twitter"
              color="from-blue-500 to-blue-600"
            />
            <SocialPreview 
              platform="Instagram" 
              username="johndoe.dev" 
              followers={8942} 
              icon="instagram"
              color="from-pink-500 to-purple-500"
            />
          </div>
        </Card>

        {/* GitHub Stats - Medium */}
        <Card size="medium" title="GitHub Activity" icon="fa-code-branch">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Total Commits (2024)</span>
              <span className="font-bold text-gray-800 dark:text-white">1,247</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Repositories</span>
              <span className="font-bold text-gray-800 dark:text-white">28</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Stars Earned</span>
              <span className="font-bold text-gray-800 dark:text-white">342</span>
            </div>
            <div className="mt-2 p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Most used language</div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                  <div className="h-full w-[45%] bg-blue-500 rounded-full"></div>
                </div>
                <span className="text-sm font-semibold">JavaScript</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Skills - Wide */}
        <Card size="wide" title="Tech Stack" icon="fa-laptop-code">
          <div className="flex flex-wrap gap-2">
            {['React', 'Vue', 'Node.js', 'Python', 'Tailwind', 'TypeScript', 'GraphQL', 'Docker', 'AWS'].map(skill => (
              <span key={skill} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm hover:scale-105 transition-transform cursor-pointer">
                {skill}
              </span>
            ))}
          </div>
        </Card>

        {/* Recent Projects - Large */}
        <Card size="large" title="Recent Projects" icon="fa-rocket">
          <div className="space-y-3">
            {[
              { name: 'E-commerce Platform', tech: 'React, Node.js', stars: 89 },
              { name: 'AI Image Generator', tech: 'Python, TensorFlow', stars: 234 },
              { name: 'Mobile Banking App', tech: 'React Native', stars: 67 }
            ].map(project => (
              <div key={project.name} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-gray-800 dark:text-white">{project.name}</h4>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <i className="fas fa-star text-sm"></i>
                    <span className="text-sm">{project.stars}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{project.tech}</p>
                <div className="mt-2 flex gap-2">
                  <button className="text-xs text-blue-500 hover:text-blue-600">Preview</button>
                  <button className="text-xs text-gray-500 hover:text-gray-600">Details</button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Contact - Medium */}
        <Card size="medium" title="Get in Touch" icon="fa-envelope">
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <i className="fas fa-envelope text-gray-400"></i>
              <span className="text-sm">john.doe@example.com</span>
            </div>
            <div className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <i className="fas fa-phone text-gray-400"></i>
              <span className="text-sm">+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <i className="fas fa-map-marker-alt text-gray-400"></i>
              <span className="text-sm">San Francisco, CA</span>
            </div>
            <button className="w-full mt-2 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all hover:scale-[1.02]">
              Send Message
            </button>
          </div>
        </Card>

        {/* Newsletter Subscription - Small */}
        <Card size="small" title="Newsletter" icon="fa-newspaper">
          <div className="space-y-2">
            <p className="text-xs text-gray-500">Get weekly updates about my work</p>
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="w-full py-2 bg-gray-800 dark:bg-gray-700 text-white rounded-lg text-sm hover:bg-gray-900 transition-colors">
              Subscribe
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BentoGrid;