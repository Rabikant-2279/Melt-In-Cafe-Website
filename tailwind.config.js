/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#d7b56d',
        surface: '#080808',
        surface2: '#111111',
        text: '#f7f3ee',
      },
      boxShadow: {
        glow: '0 22px 60px rgba(215, 181, 109, 0.18)',
        soft: '0 30px 80px rgba(0,0,0,0.35)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
};
