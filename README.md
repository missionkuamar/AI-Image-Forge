# Minimal Black & White UI ⚫⚪

A Tesla-inspired luxury monochrome landing page built with React, Vite, and Tailwind CSS. Features elegant typography, smooth transitions, and a responsive design focused on spacing and minimalism.

![Preview](https://via.placeholder.com/1200x600/000000/FFFFFF?text=LUXE+Monochrome+Design)

## ✨ Features

- **Monochrome Design** - Pure black and white palette with subtle opacity variations
- **Luxury Typography** - Inter font family with wide tracking and responsive headings
- **Smooth Transitions** - Custom cubic-bezier easing and fluid animations
- **Responsive Layout** - Mobile-first design that works on all devices
- **localStorage Support** - Saves user preferences (motion reduction, scroll positions)
- **Accessibility** - Respects reduced motion preferences with toggle option
- **Tesla-inspired Aesthetics** - Clean navigation, full-bleed hero sections, vehicle showcase

## 🚀 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **localStorage API** - Client-side persistence

## 📁 Project Structure
minimal-black-white-ui/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│ └── hero-bg.jpg # Placeholder image
└── src/
├── main.jsx # Entry point
├── App.jsx # Root component
├── index.css # Global styles & Tailwind
├── components/
│ ├── Navigation.jsx # Responsive navbar
│ ├── Hero.jsx # Hero section with parallax
│ ├── FeatureSection.jsx # Design philosophy
│ ├── VehicleShowcase.jsx # Product showcase
│ └── Footer.jsx # Footer with links
└── utils/
└── localStorage.js # Storage utilities

text

## 🛠️ Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone or create the project directory**

```bash
mkdir minimal-black-white-ui
cd minimal-black-white-ui
Create all the files as shown in the project structure above

Install dependencies

bash
npm install
Start the development server

bash
npm run dev
Open your browser and navigate to http://localhost:3000

📦 Available Scripts
Command	Description
npm run dev	Starts development server at localhost:3000
npm run build	Builds the app for production to dist/ folder
npm run preview	Previews the production build locally
🎨 Design System
Typography
Element	Size	Weight	Tracking
H1	6xl - 9xl	Light (300)	Tight
H2	4xl - 7xl	Light (300)	Tight
Body	Base - lg	Light (300)	Wide
Navigation	XS	Medium (500)	Wider
Color Palette
Primary: #000000 (Black)

Secondary: #FFFFFF (White)

Accents: Opacity variations (5%, 10%, 20%, 40%, 60%, 80%)

Spacing System
Container max-width: 1280px (7xl)

Horizontal padding: 1.5rem (mobile) → 3rem (md) → 5rem (lg)

Section padding: 6rem (mobile) → 8rem (desktop)

Component gaps: 1rem - 4rem based on context

Animations
Animation	Duration	Easing
Fade Up	0.8s	cubic-bezier(0.2, 0.9, 0.4, 1.1)
Fade In	0.6s	ease-out
Scale In	0.5s	cubic-bezier(0.2, 0.9, 0.4, 1.1)
Hover transitions	0.3s	ease
💾 localStorage Features
The app stores the following user preferences:

Key	Description	Values
luxe_reducedMotion	User's motion preference	true / false
luxe_viewMode	Grid or list view mode	'grid' / 'list'
luxe_scroll_{path}	Saved scroll positions	Number (pixels)
localStorage Utilities
javascript
import { savePreference, loadPreference } from './utils/localStorage';

// Save a preference
savePreference('reducedMotion', true);

// Load a preference
const motionPref = loadPreference('reducedMotion');

// Remove a preference
removePreference('reducedMotion');
📱 Responsive Breakpoints
Breakpoint	Prefix	Width
Mobile	(default)	< 640px
Tablet	sm:	≥ 640px
Desktop	md:	≥ 768px
Large Desktop	lg:	≥ 1024px
XL Desktop	xl:	≥ 1280px
2XL Desktop	2xl:	≥ 1536px
🎯 Component Documentation
Navigation
Fixed navbar that becomes translucent on scroll. Includes mobile hamburger menu and motion preference toggle.

Props:

prefersReducedMotion (boolean) - Current motion preference state

onToggleMotion (function) - Callback to toggle motion preference

Hero
Full-screen hero section with subtle mouse-follow parallax effect. Includes geometric background elements.

Props:

prefersReducedMotion (boolean) - Disables parallax when true

FeatureSection
Displays design philosophy features in a 2-column grid. Includes a quote section.

Props:

prefersReducedMotion (boolean) - Controls animation behavior

VehicleShowcase
Tab-based product showcase with vehicle specifications. Features hover transitions and spec bars.

Props:

prefersReducedMotion (boolean) - Controls animation behavior

Footer
Multi-column footer with links, copyright, and legal information.

🔧 Customization
Changing Colors
Modify the color classes in Tailwind configuration or component files. The design uses:

text-black / text-white

Opacity modifiers: text-black/40, bg-white/10

Modifying Typography
Update the heading-1, heading-2, etc., classes in index.css:

css
.heading-1 {
  @apply text-7xl md:text-8xl lg:text-9xl font-light tracking-tight;
}
Adding New Sections
Create a new component in src/components/

Import and add it to App.jsx

Follow the existing spacing and animation patterns

Changing Animation Timing
Modify the transitionTimingFunction in tailwind.config.js:

javascript
transitionTimingFunction: {
  'luxury': 'cubic-bezier(0.2, 0.9, 0.4, 1.1)',
}
🌐 Browser Support
Browser	Version
Chrome	Latest
Firefox	Latest
Safari	Latest
Edge	Latest
📝 License
MIT © [Your Name]

🙏 Inspiration
Tesla Motors Website - For minimal navigation and full-bleed imagery

Apple Design Language - For typography and spacing philosophy

Bauhaus Movement - For the "form follows function" approach

🤝 Contributing
Fork the repository

Create your feature branch (git checkout -b feature/amazing-feature)

Commit your changes (git commit -m 'Add some amazing feature')

Push to the branch (git push origin feature/amazing-feature)

Open a Pull Request

🐛 Known Issues
Image placeholders should be replaced with actual assets before production

Mouse parallax effect on hero section may be jittery on some touch devices

Vehicle showcase images are using placeholder divs - add actual images in production

🗺️ Roadmap
Add dark/light mode toggle

Implement full vehicle gallery

Add smooth scroll to sections

Integrate with headless CMS

Add form validation for contact section

Implement PWA support

📞 Contact
Project Link: https://github.com/yourusername/minimal-black-white-ui

Built with ⚫⚪ and attention to every pixel