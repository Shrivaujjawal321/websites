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
        burgundy: {
          50: '#fdf2f4',
          100: '#fce7eb',
          200: '#f9d0d9',
          300: '#f4a8b8',
          400: '#ed7591',
          500: '#e14d6e',
          600: '#cc2d5a',
          700: '#a8204a',
          800: '#8b1d42',
          900: '#751c3e',
          950: '#410a1e',
        },
        wine: {
          50: '#fdf2f4',
          100: '#fbe8ec',
          200: '#f8d4db',
          300: '#f2b0bd',
          400: '#ea8199',
          500: '#dd4f73',
          600: '#c93060',
          700: '#aa224d',
          800: '#8f1f45',
          900: '#791d3f',
          950: '#450b1f',
        },
      },
      fontFamily: {
        heading: ['Cinzel', 'serif'],
        body: ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
