// src/components/AsciiArt.jsx
import React, { useEffect, useState } from 'react';

const AsciiArt = () => {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    // Typing animation for ascii header (fake hacker intro)
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;
  
  return (
    <div className="mb-4 text-[#2aff2a] text-[11px] md:text-xs font-mono whitespace-pre leading-tight animate-glow select-none">
{`
  ██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗     ████████╗███████╗██████╗ ███╗   ███╗██╗███╗   ██╗ █████╗ ██╗     
  ██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗    ╚══██╔══╝██╔════╝██╔══██╗████╗ ████║██║████╗  ██║██╔══██╗██║     
  ███████║███████║██║     █████╔╝ █████╗  ██████╔╝       ██║   █████╗  ██████╔╝██╔████╔██║██║██╔██╗ ██║███████║██║     
  ██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗       ██║   ██╔══╝  ██╔══██╗██║╚██╔╝██║██║██║╚██╗██║██╔══██║██║     
  ██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║       ██║   ███████╗██║  ██║██║ ╚═╝ ██║██║██║ ╚████║██║  ██║███████╗
  ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝       ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝╚══════╝
`}
      <div className="text-[#4aff4a] text-right text-[10px] md:text-xs mt-1">[ GREEN MONOCHROME MODE ] — type 'help' to start</div>
    </div>
  );
};

export default AsciiArt;