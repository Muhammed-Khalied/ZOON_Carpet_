/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#D92323',
          redBright: '#E52521',
          redDark: '#B01A1A',
          gold: '#FFC72C',
          amber: '#F59E0B',
          cream: '#FFFDF9',
          warm: '#F8F3EA',
          charcoal: '#1A1A1A',
          charcoalSoft: '#262626',
        },
      },
      fontFamily: {
        display: ['Oswald', 'Cairo', 'sans-serif'],
        impact: ['Anton', 'Cairo', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Cairo', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 28px -6px rgba(26, 26, 26, 0.10)',
        cardHover: '0 18px 36px -8px rgba(217, 35, 35, 0.18)',
        promo: '0 10px 25px -5px rgba(255, 199, 44, 0.35)',
      },
    },
  },
  plugins: [],
};
