import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        palatinate: {
          DEFAULT: '#273BE2',
          dark: '#1A2899',
          light: '#5C6EF0',
          50: '#E8EBFC',
          100: '#D1D7F9',
          200: '#A3AFF3',
          300: '#7587ED',
          400: '#475FE7',
          500: '#273BE2',
          600: '#1D2DB5',
          700: '#1A2899',
          800: '#131E73',
          900: '#0D144D',
        },
      },
      fontFamily: {
        philosopher: ['Philosopher', 'sans-serif'],
        exo: ['Exo 2', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
