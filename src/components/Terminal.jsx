// src/components/Terminal.jsx
import React, { useState, useEffect, useRef } from 'react';

const Terminal = ({ onComplete }) => {
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState('');
  const [step, setStep] = useState(0);
  const inputRef = useRef(null);
  
  const bootSequence = [
    { text: '> INITIALIZING CYBERPUNK SYSTEM...', delay: 500 },
    { text: '> LOADING NEURAL INTERFACE...', delay: 800 },
    { text: '> ESTABLISHING SECURE CONNECTION...', delay: 600 },
    { text: '> DECRYPTING ACCESS KEYS...', delay: 700 },
    { text: '> ACCESS GRANTED.', delay: 400 },
    { text: '', delay: 300 },
    { text: 'WELCOME TO THE GRID, USER.', delay: 500 },
    { text: 'Please enter your access code to continue...', delay: 600 },
  ];
  
  useEffect(() => {
    let timeouts = [];
    let currentLines = [];
    
    bootSequence.forEach((line, idx) => {
      const timeout = setTimeout(() => {
        currentLines.push(line.text);
        setLines([...currentLines]);
        setStep(idx + 1);
      }, line.delay + (idx * 100));
      timeouts.push(timeout);
    });
    
    return () => timeouts.forEach(clearTimeout);
  }, []);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.toLowerCase() === 'cyberpunk2024') {
      setLines([...lines, `> ${input}`, '', '> ACCESS VERIFIED...', '> LOADING PORTFOLIO...']);
      setTimeout(() => {
        onComplete();
      }, 1500);
    } else {
      setLines([...lines, `> ${input}`, '> ACCESS DENIED. Try again...']);
      setInput('');
    }
  };
  
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);
  
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4" onClick={() => inputRef.current?.focus()}>
      <div className="w-full max-w-2xl bg-black/90 border border-cyan-500 rounded-lg p-6 font-mono shadow-2xl shadow-cyan-500/20">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-cyan-500/30">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-gray-500 text-sm ml-2">terminal@cyberpunk:~</span>
        </div>
        
        <div className="space-y-1">
          {lines.map((line, idx) => (
            <p key={idx} className={`${line.includes('GRANTED') || line.includes('VERIFIED') ? 'text-green-400' : line.includes('DENIED') ? 'text-red-400' : 'text-cyan-400'} text-sm md:text-base`}>
              {line}
            </p>
          ))}
          
          {step >= bootSequence.length && (
            <form onSubmit={handleSubmit} className="flex mt-2">
              <span className="text-cyan-400 mr-2">{'>'}</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent outline-none text-cyan-400 font-mono text-sm md:text-base"
                autoFocus
                spellCheck={false}
              />
            </form>
          )}
        </div>
        
        {step < bootSequence.length && (
          <div className="mt-4">
            <span className="inline-block w-3 h-5 bg-cyan-400 animate-pulse" />
          </div>
        )}
        
        <p className="text-gray-600 text-xs mt-6 border-t border-cyan-500/30 pt-4">
          HINT: Access code is "cyberpunk2024"
        </p>
      </div>
    </div>
  );
};

export default Terminal;