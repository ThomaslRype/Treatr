/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'treatr-black': '#000000',
        'treatr-dark': '#060606',
        'treatr-dark2': '#0e0e0e',
        'treatr-surface': '#111111',
        'treatr-warm': '#C8894A',
        'treatr-warm-light': '#E8A96A',
        'treatr-teal': '#2DD4BF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'warm-glow': 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(200, 137, 74, 0.20) 0%, rgba(0, 0, 0, 0) 70%)',
      },
      keyframes: {
        'orb-a': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(28px, -38px) scale(1.06)' },
          '66%': { transform: 'translate(-18px, 22px) scale(0.94)' },
        },
        'orb-b': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(-32px, 18px) scale(1.08)' },
          '66%': { transform: 'translate(22px, -28px) scale(0.92)' },
        },
        'orb-c': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(14px, -18px) scale(1.04)' },
        },
      },
      animation: {
        'orb-a': 'orb-a 14s ease-in-out infinite',
        'orb-b': 'orb-b 18s ease-in-out infinite',
        'orb-c': 'orb-c 22s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
