// src/data/terminalData.js
export const commands = [
  { name: 'help', desc: 'Show all available commands' },
  { name: 'about', desc: 'Display hacker biography & mission' },
  { name: 'skills', desc: 'List technical skills & tools' },
  { name: 'projects', desc: 'Show featured cybersecurity & dev projects' },
  { name: 'contact', desc: 'Reach out via crypto, email, or social' },
  { name: 'clear', desc: 'Clear terminal history' },
  { name: 'whoami', desc: 'Identity of the operator' },
  { name: 'sudo whoami', desc: 'Try to gain root privileges (easter egg)' },
  { name: 'neofetch', desc: 'System info with ascii art' },
  { name: 'ls', desc: 'List current directory files' },
  { name: 'cd [dir]', desc: 'Change directory (projects/ or ..)' },
  { name: 'matrix', desc: 'Simulate matrix vibe' },
  { name: 'date', desc: 'Show current server time' },
  { name: 'echo [text]', desc: 'Print any message' },
];

export const aboutText = {
  intro: '>_ identity: 0x4A6F6E // fullstack security researcher & terminal enthusiast.',
  detail: 'Experienced in React, Node.js, Python, and low-level systems. CTF player, open-source contributor, and digital craftsman. Focus on building secure, minimalistic, and performant web apps with hacker aesthetics. Currently exploring WebAssembly and blockchain forensics.'
};

export const skillsList = [
  'JavaScript/TypeScript', 'React + Vite', 'TailwindCSS', 'Node.js / Express', 'Python (Flask, Scapy)', 'Rust (Tauri)', 'Go (net/http)',
  'Linux / Bash', 'Git & GitHub Actions', 'Penetration Testing', 'Metasploit', 'Wireshark', 'Solidity (basic)', 'Docker / K8s', 'MongoDB / Postgres'
];

export const projectsList = [
  { name: '🔐 CryptoGuard Proxy', desc: 'Reverse proxy with DDoS mitigation & request filtering', tech: 'Go, TLS, Rate Limiting' },
  { name: '🧠 NeuralShell', desc: 'Command-line AI assistant with local LLM integration', tech: 'Python, Transformers, Click' },
  { name: '🌐 PortScanX', desc: 'Asynchronous network scanner with real-time dashboard', tech: 'Rust + React + WebSockets' },
  { name: '📡 PacketSifter', desc: 'Packet analysis tool + pcap visualizer', tech: 'Node.js, pcap, Express' },
  { name: '⬢ Terminal Portfolio', desc: 'This very hacker terminal! Fake shell + localStorage', tech: 'React, Tailwind, Vite' }
];

export const contactInfo = [
  { label: '✉️  Email', value: 'h4x0r@protonmail.com' },
  { label: '🐙 GitHub', value: 'github.com/0xterminal' },
  { label: '💬 Discord', value: 'hacker.terminal (join The Matrix)' },
  { label: '🐦 Twitter/X', value: '@term_h4ck' },
  { label: '📡 Session', value: '0587a9f3c2b1... (keybase verified)' }
];