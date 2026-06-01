# 🌌 Cyberpunk Developer Portfolio

<div align="center">

![Neon Preview](https://img.shields.io/badge/UI-Cyberpunk-ff00ff?style=for-the-badge&logo=neon)
![Built with React](https://img.shields.io/badge/Built%20with-React-00ffff?style=for-the-badge&logo=react)
![TailwindCSS](https://img.shields.io/badge/Styled%20with-Tailwind-00ffff?style=for-the-badge&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Powered%20by-Vite-ff00ff?style=for-the-badge&logo=vite)

**A futuristic, neon-soaked portfolio with terminal authentication, holographic cards, and interactive cyberpunk aesthetics.**

[Live Demo](#) • [Report Bug](#) • [Request Feature](#)

</div>

---

## 📸 Preview
┌─────────────────────────────────────────────────────────────┐
│ ┌─────────────────────────────────────────────────────┐ │
│ │ > INITIALIZING CYBERPUNK SYSTEM... │ │
│ │ > LOADING NEURAL INTERFACE... │ │
│ │ > ESTABLISHING SECURE CONNECTION... │ │
│ │ > ACCESS GRANTED. │ │
│ │ │ │
│ │ WELCOME TO THE GRID, USER. │ │
│ │ Please enter your access code to continue... │ │
│ │ > █ │ │
│ └─────────────────────────────────────────────────────┘ │
│ │
│ 🌟 NEON KNIGHT │
│ // FULL-STACK CYBERPUNK DEVELOPER │
│ │
│ [EXPLORE THE GRID] [DOWNLOAD RESUME] │
└─────────────────────────────────────────────────────────────┘

text

## ✨ Features

### 🔐 Terminal Authentication System
- **Boot sequence animation** with typed initialization messages
- **Access code protection** - enter `cyberpunk2024` to unlock
- **localStorage persistence** - authenticate once per browser
- **Retro terminal UI** with blinking cursor and command-line input

### 🌈 Visual Effects
- **Animated grid background** with drifting neon particles
- **Mouse-follow light effect** - cast a glow wherever your cursor moves
- **Hologram-style cards** with blur backdrop and neon borders
- **Scanline overlay** for authentic CRT monitor feel
- **Floating animations** on hero section elements
- **Glow text effects** with pulsing neon shadows

### 🎮 Interactive UI
- **Sticky navigation bar** with active section highlighting
- **Theme switching** between purple and blue neon color schemes
- **Smooth scroll navigation** between portfolio sections
- **Hover effects** on all interactive elements
- **Project cards** with tech stack tags and expandable details

### 📱 Fully Responsive
- Mobile-first design with Tailwind breakpoints
- Grid layout adapts (4 → 2 → 1 columns)
- Terminal text scales appropriately on all devices
- Touch-friendly navigation

### 💾 Data Persistence
- Terminal completion status saved to localStorage
- Theme preference remembered across sessions
- No backend required - works entirely client-side

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| **Frontend** | React 18, Vite |
| **Styling** | Tailwind CSS, CSS Animations |
| **State** | React Hooks (useState, useEffect, useRef) |
| **Storage** | localStorage API |
| **Icons** | Emoji / Unicode (no external deps) |
| **Build Tool** | Vite |

## 📁 Project Structure
cyberpunk-portfolio/
├── public/
│ └── favicon.svg
├── src/
│ ├── components/
│ │ ├── AnimatedBackground.jsx # Grid + particle system
│ │ ├── MouseLight.jsx # Mouse-follow neon effect
│ │ ├── Navbar.jsx # Sticky navigation + theme toggle
│ │ ├── Terminal.jsx # Boot sequence + authentication
│ │ ├── Hero.jsx # Main landing section
│ │ ├── Projects.jsx # Projects grid container
│ │ ├── ProjectCard.jsx # Hologram-style project cards
│ │ ├── Skills.jsx # Animated skill bars + tags
│ │ └── Contact.jsx # Contact form + social links
│ ├── App.jsx # Main app + routing logic
│ ├── main.jsx # Entry point
│ └── index.css # Global styles + animations
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md

text

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn or pnpm

### Installation

1. **Create a new Vite project**
```bash
npm create vite@latest cyberpunk-portfolio -- --template react
cd cyberpunk-portfolio
Install Tailwind CSS

bash
npm install tailwindcss postcss autoprefixer
npx tailwindcss init -p
Copy the source files from this repository into your project

Install dependencies (if any additional packages needed)

bash
npm install
Start the development server

bash
npm run dev
Build for production

bash
npm run build
Access Code
The terminal requires an access code to proceed:

text
Access Code: cyberpunk2024
This is stored in localStorage after successful authentication.

🎨 Customization
Changing the Access Code
Edit src/components/Terminal.jsx, line ~40:

jsx
if (input.toLowerCase() === 'cyberpunk2024') {  // Change this value
Adding New Projects
Edit src/components/Projects.jsx, add to the projects array:

jsx
{
  title: 'YOUR PROJECT',
  description: 'Project description here',
  tech: ['React', 'Tailwind', 'Three.js'],
  icon: '🚀',
}
Modifying Skills
Edit src/components/Skills.jsx, update the skills array:

jsx
{ name: 'NEW SKILL', level: 85, color: '#00ffff' }
Changing Theme Colors
Edit tailwind.config.js and the color classes in components, or modify the theme toggle logic in App.jsx.

🌐 Browser Support
Browser	Version
Chrome	90+
Firefox	88+
Safari	14+
Edge	90+
Mobile Chrome	Latest
Mobile Safari	Latest
📱 Responsive Breakpoints
Breakpoint	Width	Layout Changes
Mobile	< 640px	Single column, reduced padding
Tablet	640px - 1024px	Two columns, larger text
Desktop	> 1024px	Four columns, full effects
🔧 Configuration Options
Tailwind Config (tailwind.config.js)
Custom animations and gradients are already configured:

animate-float - Floating hero element

animate-glow - Pulsing neon text

animate-pulse-slow - Slow pulsing effect

Global Styles (src/index.css)
Neon text effect via .neon-text

Scanline animation via .scanline

Custom scrollbar styling

🎯 Future Enhancements
Add Three.js 3D model in hero section

Implement audio reactive elements

Add more terminal commands (help, ls, cat)

Create blog section with markdown support

Add WebGL particle system

Implement PWA capabilities

Add dark/light mode toggle (beyond purple/blue)

🤝 Contributing
Contributions are welcome! Please follow these steps:

Fork the repository

Create a feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
This project is licensed under the MIT License - see below:

text
MIT License

Copyright (c) 2024 Cyberpunk Developer

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions...

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND...
🙏 Acknowledgments
Inspired by cyberpunk aesthetics from Blade Runner, Cyberpunk 2077, and Akira

Neon color palette inspired by synthwave and outrun art

Terminal UI concept from classic hacker movies

Particle animation system inspired by modern Three.js portfolios

📧 Contact
For any inquiries, please reach out through the contact form in the portfolio or open an issue on GitHub.

<div align="center">
Made with ⚡ and 🟣 by a cyberpunk enthusiast

Report Bug • Request Feature

</div> ```