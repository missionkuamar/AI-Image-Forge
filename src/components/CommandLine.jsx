// src/components/CommandLine.jsx
import React, { useState, useRef, useEffect } from 'react';

const CommandLine = ({ onExecute, currentDir }) => {
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    // Auto focus input on mount and after submission
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (input.trim().length > 0) {
        onExecute(input);
        setInput('');
      } else {
        onExecute(''); // handle empty command
        setInput('');
      }
      // keep focus
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  };

  // click anywhere on command line to focus
  const handleContainerClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-wrap items-start gap-2 w-full" onClick={handleContainerClick}>
      <div className="flex-shrink-0 flex items-center gap-1 font-mono text-[#2aff2a] text-sm md:text-base">
        <span className="font-bold">┌─[</span>
        <span className="text-[#5eff5e]">visitor</span>
        <span>@</span>
        <span className="text-[#5eff5e]">hacker-shell</span>
        <span>]</span>
      </div>
      <div className="flex flex-wrap items-center gap-1 w-full md:w-auto flex-1">
        <div className="text-[#2aff2a] font-mono text-sm md:text-base flex-shrink-0">
          <span>└─╼</span>
          <span className="mx-1 text-[#55ff55]">[</span>
          <span className="text-[#aaffaa]">{currentDir}</span>
          <span className="mx-1 text-[#55ff55]">]</span>
          <span className="ml-1">$</span>
        </div>
        <div className="relative flex-1 min-w-[120px]">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="command-input text-sm md:text-base bg-transparent w-full border-none outline-none font-mono p-0 m-0"
            spellCheck="false"
            autoComplete="off"
          />
          {/* Fake typing cursor blinking effect */}
          <div className="absolute right-0 top-0 bottom-0 flex items-center pointer-events-none">
            {input.length === 0 && (
              <span className="w-2 h-5 bg-[#2aff2a] animate-blink"></span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandLine;