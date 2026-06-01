// components/GalaxyBackground.jsx
import React from 'react';

const GalaxyBackground = () => {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden">
      {/* Deep space gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f2a] via-[#0f172a] to-[#030014]"></div>
      
      {/* Nebula / galaxy glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-500/20 rounded-full blur-[100px] animate-pulse delay-700"></div>
      <div className="absolute top-2/3 left-1/2 w-64 h-64 bg-cyan-400/15 rounded-full blur-[90px] animate-pulse delay-1000"></div>
      
      {/* Twinkling stars (static overlay) */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 512 512%22%3E%3Ccircle cx=%2220%22 cy=%2230%22 r=%221.5%22 fill=%22white%22/%3E%3Ccircle cx=%22120%22 cy=%22100%22 r=%221%22 fill=%22white%22/%3E%3Ccircle cx=%22300%22 cy=%2250%22 r=%222%22 fill=%22white%22/%3E%3Ccircle cx=%22400%22 cy=%22200%22 r=%221.2%22 fill=%22white%22/%3E%3Ccircle cx=%22150%22 cy=%22350%22 r=%221.8%22 fill=%22white%22/%3E%3Ccircle cx=%22450%22 cy=%22420%22 r=%221%22 fill=%22white%22/%3E%3Ccircle cx=%2270%22 cy=%22460%22 r=%221.5%22 fill=%22white%22/%3E%3Ccircle cx=%22280%22 cy=%22180%22 r=%221.2%22 fill=%22white%22/%3E%3Ccircle cx=%22380%22 cy=%22300%22 r=%221%22 fill=%22white%22/%3E%3C/svg%3E')] opacity-40 bg-repeat"></div>
    </div>
  );
};

export default GalaxyBackground;