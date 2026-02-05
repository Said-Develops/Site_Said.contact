/** @type {import('tailwindcss').Config} */
export default {
  // Indique à Tailwind où chercher les classes utilisées
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Police personnalisée (Poppins)
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'sans': ['Poppins', 'system-ui', 'sans-serif'], // Poppins par défaut
      },
      // Couleurs du thème Glassmorphism
      colors: {
        'primary': '#667eea',      // Violet/bleu lumineux
        'secondary': '#764ba2',    // Violet foncé
        'dark': {
          '100': '#24243e',
          '200': '#302b63',
          '300': '#0f0c29',
        }
      },
      // Animations personnalisées
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      // Backdrop blur pour l'effet glassmorphism
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}