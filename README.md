# 🎬 Netflix Style Portfolio - Cinematic Showcase

A stunning, production-ready portfolio website inspired by Netflix's UI design. Built with React, Vite, TailwindCSS, and featuring horizontal scrolling project cards, hover expand effects, video previews, and localStorage persistence.

![Netflix Style Portfolio Demo](https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80)

## ✨ Features

- **🎥 Cinematic Hero Banner** - Full-width video background with animated content overlay
- **📱 Horizontal Scrolling Cards** - Smooth horizontal scroll rows with custom navigation buttons
- **🪄 Hover Expand Effect** - Cards scale up and reveal additional project details on hover
- **🎬 Video Previews** - Auto-playing video previews when hovering over project cards
- **🌙 Dark Cinematic Theme** - Netflix-inspired red/black color scheme with gradient overlays
- **💾 LocalStorage Persistence** - Project data automatically saved to browser localStorage
- **📱 Fully Responsive** - Optimized for mobile, tablet, and desktop devices
- **🎯 Smooth Animations** - CSS transitions and keyframe animations for polished UX
- **🔍 Multi-row Layout** - Multiple project rows (Featured, Award Winners, Latest Releases)

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework with hooks |
| **Vite** | Build tool and dev server |
| **TailwindCSS** | Utility-first styling |
| **Lucide React** | Icon library |
| **LocalStorage API** | Data persistence |

## 📁 Folder Structure
netflix-portfolio/
├── index.html # Entry HTML file
├── package.json # Dependencies and scripts
├── vite.config.js # Vite configuration
├── tailwind.config.js # TailwindCSS config
├── postcss.config.js # PostCSS config
├── public/
│ └── vite.svg # Public assets
└── src/
├── main.jsx # React entry point
├── App.jsx # Main app component
├── index.css # Global styles + Tailwind
├── components/
│ ├── HeroBanner.jsx # Hero section with video
│ ├── ProjectRow.jsx # Horizontal scroll container
│ ├── ProjectCard.jsx # Individual project card
│ └── VideoPreview.jsx # Video hover component
├── hooks/
│ └── useLocalStorage.js # Custom localStorage hook
├── data/
│ └── defaultProjects.js # Default project data
└── utils/
└── constants.js # App constants and config

text

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Step 1: Create and navigate to project

```bash
# Create new Vite project with React template
npm create vite@latest netflix-portfolio -- --template react

# Enter project directory
cd netflix-portfolio
Step 2: Install dependencies
bash
# Install TailwindCSS and its dependencies
npm install -D tailwindcss postcss autoprefixer

# Initialize TailwindCSS configuration
npx tailwindcss init -p

# Install additional required packages
npm install lucide-react
Step 3: Configure TailwindCSS
Replace the contents of tailwind.config.js with:

javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'scale-up': 'scaleUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleUp: {
          '0%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
Step 4: Create all project files
Copy the following files into their respective locations (see folder structure above):

src/main.jsx

src/App.jsx

src/index.css

src/components/HeroBanner.jsx

src/components/ProjectRow.jsx

src/components/ProjectCard.jsx

src/components/VideoPreview.jsx

src/hooks/useLocalStorage.js

src/data/defaultProjects.js

src/utils/constants.js

Step 5: Start development server
bash
npm run dev
Open http://localhost:5173 to view your portfolio.

📦 Building for Production
bash
# Create production build
npm run build

# Preview production build locally
npm run preview
The build output will be in the dist/ folder, ready for deployment.

🎨 Customization Guide
Adding Your Own Projects
Edit src/data/defaultProjects.js to add or modify projects:

javascript
{
  id: 7,                                    // Unique identifier
  title: "YOUR PROJECT TITLE",              // Display title
  category: "Film / Series / Short",        // Category label
  description: "Your project description",  // Shown on hover
  thumbnail: "https://your-image-url.jpg",  // Card thumbnail
  videoPreview: "https://video-url.mp4",    // Auto-play preview
  year: "2024",                             // Release year
  rating: "9.5"                             // Rating (0-10)
}
Changing Hero Banner
Update src/utils/constants.js:

javascript
export const HERO_CONTENT = {
  title: "YOUR TITLE",
  subtitle: "YOUR SUBTITLE",
  description: "Your hero description text",
  ctaText: "EXPLORE WORK",
  backgroundVideo: "https://your-video-url.mp4"
};
Styling Modifications
Primary Color: Change red-600/red-500 classes to any TailCSS color

Card Width: Adjust w-[280px] in ProjectCard.jsx

Animation Timing: Modify duration-300 classes

Adding More Rows
In src/App.jsx, duplicate the ProjectRow component:

jsx
<ProjectRow 
  title="YOUR ROW TITLE" 
  projects={projects.filter(p => p.category === "Your Category")} 
/>
🌐 Deployment Options
Deploy to Netlify
bash
# Build the project
npm run build

# Drag and drop the 'dist' folder to Netlify
# Or use Netlify CLI
npx netlify deploy --prod --dir=dist
Deploy to Vercel
bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
Deploy to GitHub Pages
bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts
"deploy": "gh-pages -d dist"

# Build and deploy
npm run build && npm run deploy
📱 Responsive Breakpoints
Breakpoint	Width	Behavior
Mobile	< 768px	Card width: 280px, reduced padding
Tablet	768px - 1024px	Card width: 320px
Desktop	> 1024px	Card width: 360px, enhanced animations
🔧 Troubleshooting
Videos not auto-playing
Browsers may block autoplay with sound. Videos are set to muted by default

Check that video URLs support CORS and are accessible via HTTPS

Horizontal scroll not smooth
Ensure scroll-behavior: smooth is in CSS

Check that browser supports CSS scroll-behavior

LocalStorage not persisting
Verify browser localStorage is enabled

Check for console errors regarding storage quota

📄 License
MIT License - feel free to use this for personal or commercial projects.

🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

Fork the repository

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📧 Contact
Project Link: https://github.com/yourusername/netflix-portfolio

🎯 Quick Commands Reference
bash
npm run dev        # Start development server
npm run build      # Create production build
npm run preview    # Preview production build
npm run deploy     # Deploy to GitHub Pages (if configured)
🌟 Credits
Video previews from Mixkit

Thumbnail images from Unsplash

Icons from Lucide and FontAwesome

