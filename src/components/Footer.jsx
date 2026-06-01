import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    'Vehicles': ['Model S', 'Model 3', 'Model X', 'Model Y'],
    'Charging': ['Supercharger', 'Home Charging', 'Charging Stations'],
    'Support': ['Contact Us', 'FAQ', 'Service Centers', 'Roadside Help'],
    'Company': ['About LUXE', 'Careers', 'Sustainability', 'Investors'],
  };
  
  return (
    <footer className="bg-white border-t border-black/10 py-16 md:py-20">
      <div className="container-luxury">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs uppercase tracking-wider font-semibold text-black/60 mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-black/40 hover:text-black transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="pt-12 border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-black/40">
            © {currentYear} LUXE. All rights reserved.
          </div>
          
          <div className="flex space-x-8">
            <a href="#" className="text-xs uppercase tracking-wider text-black/40 hover:text-black transition-colors">
              Privacy
            </a>
            <a href="#" className="text-xs uppercase tracking-wider text-black/40 hover:text-black transition-colors">
              Terms
            </a>
            <a href="#" className="text-xs uppercase tracking-wider text-black/40 hover:text-black transition-colors">
              Cookies
            </a>
          </div>
          
          <div className="text-xs tracking-wider text-black/30">
            Monochrome Design System
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;