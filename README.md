
markdown
# 🔐 Hacker Terminal Portfolio

![Version](https://img.shields.io/badge/version-2.0-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-green)
![Vite](https://img.shields.io/badge/Vite-5.0-purple)

## 🖥️ Live Demo

A cyberpunk-style terminal portfolio with Linux-like interface, typing animations, and command-based navigation.

## ✨ Features

- **Linux Terminal UI** - Authentic command-line interface experience
- **Typing Animations** - Smooth cursor blinking and typing effects
- **Command-Based Navigation** - Navigate through portfolio using shell commands
- **Fake Shell Commands** - Realistic terminal commands (ls, cd, pwd, whoami, etc.)
- **Green Monochrome Mode** - Classic hacker aesthetic with green-on-black theme
- **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- **LocalStorage Persistence** - Saves command history between sessions
- **15+ Commands** - Interactive commands to explore portfolio content

## 🎮 Available Commands

| Command | Description |
|---------|-------------|
| `help` | Display all available commands |
| `about` | Show hacker biography & mission |
| `skills` | List technical skills & tools |
| `projects` | Display featured projects |
| `contact` | Show contact information |
| `clear` | Clear terminal history |
| `whoami` | Display identity information |
| `sudo whoami` | Easter egg - gain root privileges |
| `neofetch` | System information with ASCII art |
| `ls` | List directory contents |
| `cd [dir]` | Change directory (projects/ or ..) |
| `pwd` | Print working directory |
| `echo [text]` | Print any message |
| `date` | Show current server time |
| `matrix` | Simulate matrix mode |

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Icons**: Emoji-based (no external dependencies)
- **Fonts**: Google Fonts - Fira Code
- **State Management**: React Hooks (useState, useEffect)
- **Persistence**: LocalStorage API

## 📁 Project Structure
hacker-terminal/
├── src/
│ ├── components/
│ │ ├── TerminalHeader.jsx # Terminal window header with controls
│ │ ├── CommandLine.jsx # Interactive command input line
│ │ ├── HistoryEntry.jsx # Command and response display
│ │ └── AsciiArt.jsx # Welcome ASCII art banner
│ ├── data/
│ │ └── terminalData.js # Portfolio content and commands data
│ ├── App.jsx # Main application logic
│ ├── main.jsx # Application entry point
│ └── index.css # Global styles and animations
├── public/
│ └── vite.svg # Favicon
├── index.html # HTML template
├── package.json # Dependencies and scripts
├── tailwind.config.js # TailwindCSS configuration
├── postcss.config.js # PostCSS configuration
└── README.md # Project documentation

text

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Step 1: Create Vite Project

```bash
npm create vite@latest hacker-terminal -- --template react
cd hacker-terminal
Step 2: Install Dependencies
bash
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
Step 3: Install Additional Fonts
Add Fira Code font by including in index.html:

html
<link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&display=swap" rel="stylesheet">
Step 4: Configure TailwindCSS
Replace tailwind.config.js with the configuration provided in the project files.

Step 5: Add Project Files
Copy all the source files from the project into their respective directories.

Step 6: Run Development Server
bash
npm run dev
Step 7: Build for Production
bash
npm run build
npm run preview
🎯 How to Use
Start the terminal - The portfolio loads with a welcome message

Type commands - Enter any command from the list above

Press Enter - Execute the command and see the response

Navigate - Use ls and cd projects to explore

Clear screen - Use clear to reset the terminal

Session persistence - Your command history saves automatically

🎨 Customization
Changing Portfolio Content
Edit src/data/terminalData.js to update:

About section - Modify aboutText object

Skills - Update skillsList array

Projects - Edit projectsList array with your projects

Contact info - Change contactInfo array

Commands - Add or remove commands in commands array

Styling Modifications
Colors - Modify Tailwind color classes in components

Animations - Adjust animation durations in tailwind.config.js

Fonts - Change font family in index.css

Adding New Commands
In App.jsx, add a new case to the switch statement:

javascript
case 'yourcommand':
  addHistoryEntry({ 
    type: 'response', 
    content: 'Your response here' 
  });
  break;
📱 Responsive Design
The terminal is fully responsive with:

Desktop: Full terminal experience with all features

Tablet: Adjusted padding and font sizes

Mobile: Compact layout with scrollable terminal area

🔒 LocalStorage Features
Command History: Saves all commands and responses

Session Persistence: Terminal state persists after page refresh

Clear Functionality: clear command resets localStorage

🐛 Troubleshooting
Common Issues
Backtick errors in neofetch - Use the simplified ASCII art version provided

TailwindCSS not working - Ensure PostCSS configuration is correct

Commands not responding - Check case sensitivity (all commands lowercase)

LocalStorage not saving - Check browser privacy settings

Development Tips
Use npm run dev for hot reloading

Check browser console for errors

Clear localStorage manually if needed: localStorage.clear()

🌟 Future Enhancements
Tab completion for commands

Command history (up/down arrow keys)

More ASCII art variations

Custom themes (amber, blue, purple)

Sound effects for typing

Multi-user session support

Export command history feature

📄 License
MIT License - Feel free to use and modify for your own portfolio!

🤝 Contributing
Contributions, issues, and feature requests are welcome!

📧 Contact
For questions or suggestions, reach out via:

GitHub Issues

Email: your-email@example.com

🙏 Acknowledgments
Inspired by classic hacker movies and terminal interfaces

Built with React and TailwindCSS

ASCII art from various open-source collections

Made with 💚 by Terminal Hacker | Green Monochrome Forever

text

This README provides:
1. **Project overview** - What the project does and its features
2. **Technical details** - Stack, structure, and commands
3. **Installation guide** - Step-by-step setup instructions
4. **Usage instructions** - How to interact with the terminal
5. **Customization guide** - How to modify content and styling
6. **Troubleshooting** - Common issues and solutions
7. **Future enhancements** - Planned features

Save this as `README.md` in your project root directory.