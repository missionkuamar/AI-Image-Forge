import React from 'react';

const features = [
  {
    number: '01',
    title: 'Monochrome',
    subtitle: 'Essence',
    description: 'A deliberate reduction to black and white. Every shade tells a story of contrast and clarity.',
  },
  {
    number: '02',
    title: 'Precision',
    subtitle: 'Typography',
    description: 'Carefully crafted letter spacing and scale. Words become architecture.',
  },
  {
    number: '03',
    title: 'Luxury',
    subtitle: 'Spacing',
    description: 'Generous margins and deliberate gaps create an experience of breath and rhythm.',
  },
  {
    number: '04',
    title: 'Fluid',
    subtitle: 'Transitions',
    description: 'Smooth, meaningful movements that respond to your every interaction.',
  },
];

const FeatureSection = ({ prefersReducedMotion }) => {
  const containerClass = prefersReducedMotion 
    ? 'grid md:grid-cols-2 gap-12 md:gap-16' 
    : 'grid md:grid-cols-2 gap-12 md:gap-16 animate-fade-in';
  
  return (
    <section className="py-24 md:py-32 bg-white border-t border-black/5">
      <div className="container-luxury">
        {/* Section Header */}
        <div className={`text-center mb-16 md:mb-24 ${prefersReducedMotion ? 'opacity-100' : 'animate-fade-up'}`}>
          <p className="text-xs uppercase tracking-super-wide text-black/40 mb-4">Design Philosophy</p>
          <h2 className="heading-2 max-w-3xl mx-auto">
            Where every pixel<br />has purpose
          </h2>
        </div>
        
        {/* Features Grid */}
        <div className={containerClass}>
          {features.map((feature, index) => (
            <div
              key={feature.number}
              className={`group border-b border-black/10 pb-8 md:pb-10 hover:border-black/30 transition-colors duration-500 ${
                !prefersReducedMotion ? 'animate-fade-up' : ''
              }`}
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              <div className="flex justify-between items-start">
                <span className="text-5xl md:text-6xl font-light text-black/20 group-hover:text-black/40 transition-colors duration-500">
                  {feature.number}
                </span>
                <div className="w-px h-8 bg-black/10 group-hover:h-12 transition-all duration-500"></div>
              </div>
              <h3 className="text-2xl md:text-3xl font-light mt-6 mb-2">
                {feature.title}<br />
                <span className="font-medium">{feature.subtitle}</span>
              </h3>
              <p className="body-text text-black/60 mt-4 max-w-md">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Quote Section */}
        <div className={`mt-24 pt-12 border-t border-black/5 text-center ${
          !prefersReducedMotion ? 'animate-fade-up' : ''
        }`} style={{ animationDelay: '0.4s' }}>
          <blockquote className="max-w-4xl mx-auto">
            <p className="text-2xl md:text-3xl lg:text-4xl font-light italic leading-[1.4] text-black/80">
              "Simplicity is the ultimate sophistication."
            </p>
            <footer className="mt-6 text-sm uppercase tracking-wider text-black/40">
              — Leonardo da Vinci
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;