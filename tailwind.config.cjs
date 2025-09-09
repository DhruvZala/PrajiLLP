/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          700: '#0f766e',
          800: '#0b5c56',
        },
        accent: {
          500: '#f59e0b',
          600: '#d97706',
        },
      },
      boxShadow: {
        header: '0 4px 18px rgba(0,0,0,0.12)',
      }
    },
  },
  plugins: [],
}

