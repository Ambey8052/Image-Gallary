/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1f2937',
        paper: '#f7f3ed',
        sand: '#e8dfd2',
        clay: '#8d6e63',
        moss: '#6d7f6a',
      },
      boxShadow: {
        soft: '0 12px 40px rgba(31, 41, 55, 0.08)',
      },
    },
  },
  plugins: [],
};
