/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0a0a0a', // Deepest black
          card: '#151515', // Slightly lighter black for cards
          gold: '#C5A880', // Elegant champagne gold
          cream: '#F5F2EB', // Soft warm text
          muted: '#8A8A8A', // Muted gray
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(197, 168, 128, 0.15)',
      }
    },
  },
  plugins: [],
}