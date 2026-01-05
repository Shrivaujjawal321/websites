import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: '#faf5f5',
          100: '#f5e8e8',
          200: '#edd5d5',
          300: '#deb3b3',
          400: '#ca8a8a',
          500: '#b36666',
          600: '#9e4f4f',
          700: '#854343',
          800: '#722f37',
          900: '#800020',
          950: '#4a0013',
        },
        maroon: {
          DEFAULT: '#722f37',
          light: '#8b4a52',
          dark: '#5a242c',
        },
        light: {
          DEFAULT: '#faf5f5',
          hover: '#f5e8e8',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;
