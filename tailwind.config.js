// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'alegreya': ['Alegreya', 'serif'],
      },
      colors: {
        'primary-red': '#FF2625',
        'dark-charcoal': '#3A1212',
        'soft-pink': '#FFF3F4',
        'light-orange': '#FFA9A9',
        'warm-yellow': '#FCC757',
      },
      screens: {
        'xs': '475px',
      }
    },
  },
  plugins: [],
}