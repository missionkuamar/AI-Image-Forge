// src/App.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import TerminalHeader from './components/TerminalHeader';
import CommandLine from './components/CommandLine';
import HistoryEntry from './components/HistoryEntry';
import AsciiArt from './components/AsciiArt';
import { commands, aboutText, skillsList, contactInfo, projectsList } from './data/terminalData';

function App() {
  const [history, setHistory] = useState([]);
  const [currentDir, setCurrentDir] = useState('~');
  const terminalEndRef = useRef(null);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('terminal_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setHistory(parsed);
      } catch(e) { console.warn(e); }
    }
    // Welcome message on first load
    if (!saved || saved.length === 0) {
      setHistory([
        { type: 'system', content: 'Welcome to Hacker Terminal Portfolio v2.0' },
        { type: 'system', content: 'Type \'help\' to see available commands.' },
        { type: 'system', content: '___________________________________________' }
      ]);
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem('terminal_history', JSON.stringify(history));
    } else {
      localStorage.removeItem('terminal_history');
    }
  }, [history]);

  // Auto-scroll to bottom on new history
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const addHistoryEntry = (entry) => {
    setHistory(prev => [...prev, entry]);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('terminal_history');
  };

  const processCommand = useCallback((cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    const args = trimmed.split(/\s+/);
    const mainCmd = args[0];

    // Add command to history
    addHistoryEntry({ type: 'command', content: cmd, dir: currentDir });

    // Handle commands
    switch (mainCmd) {
      case 'help':
        addHistoryEntry({ type: 'response', content: (
          <div className="space-y-1">
            <p><span className="text-[#2aff2a] font-bold">Available commands:</span></p>
            {commands.map(cmd => (
              <p key={cmd.name}><span className="text-[#44ff44]">➜</span> <span className="font-semibold text-[#2aff2a]">{cmd.name}</span> — {cmd.desc}</p>
            ))}
            <p className="mt-2 text-[#88ff88] text-xs">Tab completion: not implemented, but you can type precisely.</p>
          </div>
        ) });
        break;
      case 'about':
        addHistoryEntry({ type: 'response', content: (
          <div>
            <p className="mb-2">{aboutText.intro}</p>
            <p>{aboutText.detail}</p>
          </div>
        ) });
        break;
      case 'skills':
        addHistoryEntry({ type: 'response', content: (
          <div>
            <p className="mb-2 text-[#2aff2a]">⚡ Technical Skillset:</p>
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-1 list-disc pl-5">
              {skillsList.map(skill => (
                <li key={skill} className="text-[#b3ffb3]">{skill}</li>
              ))}
            </ul>
          </div>
        ) });
        break;
      case 'projects':
        addHistoryEntry({ type: 'response', content: (
          <div className="space-y-4">
            <p className="text-[#2aff2a] mb-2">📁 REPOSITORIES & PROJECTS:</p>
            {projectsList.map(proj => (
              <div key={proj.name} className="border-l-2 border-[#2aff2a] pl-3 py-1">
                <p><span className="text-[#5aff5a] font-bold">{proj.name}</span> — {proj.desc}</p>
                {proj.tech && <p className="text-xs text-[#88ff88] mt-1">🛠️ {proj.tech}</p>}
              </div>
            ))}
          </div>
        ) });
        break;
      case 'contact':
        addHistoryEntry({ type: 'response', content: (
          <div className="space-y-2">
            <p className="text-[#2aff2a]">📫 CONTACT / SOCIAL:</p>
            {contactInfo.map(contact => (
              <p key={contact.label}><span className="text-[#55ff55]">{contact.label}:</span> <span className="text-white/90">{contact.value}</span></p>
            ))}
            <p className="text-sm mt-2 italic text-[#88ff88]">— PGP fingerprint: 3A4F 2B1C 9E8D 77FA 01BC</p>
          </div>
        ) });
        break;
      case 'clear':
        clearHistory();
        break;
      case 'whoami':
        addHistoryEntry({ type: 'response', content: 'h4x0r@portfolio ~ $ whoami\n> terminal.architect | fullstack.engineer | ctf.player' });
        break;
      case 'date':
        addHistoryEntry({ type: 'response', content: new Date().toLocaleString() });
        break;
      case 'sudo':
        if (args[1] === 'whoami') {
          addHistoryEntry({ type: 'response', content: 'root👾 access granted. You are the matrix.' });
        } else {
          addHistoryEntry({ type: 'response', content: 'sudo: permission denied: incident reported to /var/log/hack.log' });
        }
        break;
      case 'neofetch':
        addHistoryEntry({ type: 'response', content: (
          <pre className="font-mono text-xs md:text-sm whitespace-pre text-[#2aff2a]">
{`
    ┌─────────────────────────────────────────────────────────┐
    │  ██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗       │
    │  ██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗      │
    │  ███████║███████║██║     █████╔╝ █████╗  ██████╔╝      │
    │  ██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗      │
    │  ██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║      │
    │  ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝      │
    └─────────────────────────────────────────────────────────┘
    
    user@h4x0r-terminal
    OS: HackerTerminalOS 24.04
    Shell: zsh 5.9
    Terminal: xterm-256color
    Theme: Green-Monochrome
    Uptime: 99 days (hacker stamina)
    Skills: React, Node, Py, Rust, Go
    Shell: bash compatible
`}
          </pre>
        ) });
        break;
      case 'ls':
        addHistoryEntry({ type: 'response', content: (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-1">
            <span className="text-[#4aff4a]">about.md</span>
            <span className="text-[#4aff4a]">skills.cfg</span>
            <span className="text-[#4aff4a]">projects/</span>
            <span className="text-[#4aff4a]">contact.sh</span>
            <span className="text-[#2aff2a]">.bashrc</span>
            <span className="text-[#2aff2a]">README.md</span>
          </div>
        ) });
        break;
      case 'pwd':
        addHistoryEntry({ type: 'response', content: `/home/${currentDir === '~' ? 'visitor' : currentDir}` });
        break;
      case 'cd':
        if (args[1] === '..') {
          setCurrentDir('~');
          addHistoryEntry({ type: 'response', content: '⟵ moved to home directory' });
        } else if (args[1] === '/') {
          setCurrentDir('/');
          addHistoryEntry({ type: 'response', content: '📍 at root' });
        } else if (args[1] === 'projects') {
          setCurrentDir('projects');
          addHistoryEntry({ type: 'response', content: '📂 changed directory to projects/' });
        } else if (!args[1]) {
          setCurrentDir('~');
        } else {
          addHistoryEntry({ type: 'response', content: `cd: ${args[1]}: No such directory` });
        }
        break;
      case 'echo':
        const message = args.slice(1).join(' ') || '...';
        addHistoryEntry({ type: 'response', content: message });
        break;
      case 'matrix':
        addHistoryEntry({ type: 'response', content: '💚 Follow the white rabbit... [matrix mode simulated]' });
        break;
      case '':
        // empty command, do nothing
        break;
      default:
        addHistoryEntry({ type: 'response', content: `command not found: ${mainCmd}. Type 'help' for available commands.` });
        break;
    }
    return true;
  }, [currentDir]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-3 md:p-6">
      <div className="w-full max-w-5xl mx-auto bg-[#030f03]/90 backdrop-blur-sm rounded-xl border border-[#2aff2a]/40 terminal-glow overflow-hidden shadow-2xl">
        <TerminalHeader />
        {/* Terminal Body */}
        <div className="p-4 md:p-6 h-[70vh] md:h-[68vh] overflow-y-auto flex flex-col space-y-2 font-mono">
          <AsciiArt />
          <div className="space-y-3 mt-2">
            {history.map((entry, idx) => (
              <HistoryEntry key={idx} entry={entry} />
            ))}
            <div ref={terminalEndRef} />
          </div>
        </div>
        {/* Command Input Line */}
        <div className="border-t border-[#2aff2a]/30 bg-[#051005]/70 p-3 md:p-4">
          <CommandLine 
            onExecute={processCommand} 
            currentDir={currentDir}
          />
          <div className="text-[#55ff55]/40 text-[10px] md:text-xs mt-2 flex justify-between">
            <span>🔒 encrypted session | green-monochrome mode</span>
            <span>⚡ commands: help, about, skills, projects, contact, clear</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;