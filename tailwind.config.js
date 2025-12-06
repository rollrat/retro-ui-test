/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-green': '#00FFA3',
        'dark-green': '#003d2a',
        'deep-black': '#050505',
      },
      fontFamily: {
        'mono': ['VT323', 'Courier Prime', 'monospace'],
        'heading': ['Inter', 'Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 255, 163, 0.5), 0 0 40px rgba(0, 255, 163, 0.3)',
        'neon-sm': '0 0 10px rgba(0, 255, 163, 0.4)',
      },
    },
  },
  plugins: [],
}

