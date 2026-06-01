// src/components/TerminalHeader.jsx
import React, { useState, useEffect } from 'react';

const TerminalHeader = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#071007] border-b border-[#2aff2a]/50 px-4 py-2 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
        </div>
        <div className="text-[#2aff2a] text-sm font-mono font-bold tracking-wider">
          <span className="hidden sm:inline">h4x0r@terminal</span>
          <span className="sm:hidden">h4x0r:~</span>
          <span className="mx-1">—</span>
          <span className="text-[#88ff88] text-xs animate-pulse">⚡ ACTIVE</span>
        </div>
      </div>
      <div className="text-[#2aff2a] text-xs md:text-sm font-mono">
        <span>🐉 HACKER TERMINAL v2.0 | </span>
        <span className="text-[#88ff88]">{time.toLocaleTimeString()}</span>
      </div>
    </div>
  );
};

export default TerminalHeader;