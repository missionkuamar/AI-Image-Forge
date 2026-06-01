// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"Fira Code"', '"Cascadia Code"', 'monospace'],
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'typing': 'typing 0.03s steps(1) forwards',
        'glow': 'glow 1.5s ease-in-out infinite alternate',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        typing: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        glow: {
          '0%': { textShadow: '0 0 2px #0f0, 0 0 5px #0f0' },
          '100%': { textShadow: '0 0 8px #0f0, 0 0 15px #0f0' },
        },
      },
    },
  },
  plugins: [],
}