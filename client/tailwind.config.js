/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Serif Display"', 'serif'],
        sans: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          950: '#061a2f',
          900: '#0b2a4a',
          800: '#0f3d6e',
          700: '#145ea8',
          600: '#1d7fd8',
          500: '#2aa3ff',
          300: '#8fd1ff',
          100: '#eaf5ff',
        },
      },
      boxShadow: {
        soft: '0 24px 60px rgba(9, 38, 70, 0.14)',
      },
    },
  },
  plugins: [],
};