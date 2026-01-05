/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'peacock-teal': {
          50: '#e6f7f9',
          100: '#b3e8ed',
          200: '#80d9e1',
          300: '#4dcad5',
          400: '#1abbc9',
          500: '#008b9c', // Primary Peacock Teal
          600: '#007082',
          700: '#005561',
          800: '#003a41',
          900: '#001f21',
        },
      },
      fontFamily: {
        sans: ['Mukta', 'sans-serif'],
        display: ['Archivo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
