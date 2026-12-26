/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1a1a1a',
        card: '#2a2a2a',
        accent: '#8b5cf6',
      },
    },
  },
  plugins: [],
};
