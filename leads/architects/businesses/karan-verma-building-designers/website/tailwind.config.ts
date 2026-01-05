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
        vermillion: {
          DEFAULT: '#e34234',
          50: '#fef2f1',
          100: '#fde3e1',
          200: '#fbccc8',
          300: '#f7aaa3',
          400: '#f17a6d',
          500: '#e34234',
          600: '#d1321f',
          700: '#af2717',
          800: '#912316',
          900: '#782219',
          950: '#410e08',
        },
        tomato: {
          DEFAULT: '#ff6347',
          50: '#fff3f1',
          100: '#ffe4df',
          200: '#ffcec4',
          300: '#ffaa9a',
          400: '#ff7a5f',
          500: '#ff6347',
          600: '#ed3314',
          700: '#c8260b',
          800: '#a5230d',
          900: '#882312',
          950: '#4a0d04',
        },
        dark: {
          DEFAULT: '#1a1210',
          50: '#f6f5f4',
          100: '#e7e5e3',
          200: '#d1cbc7',
          300: '#b4aaa3',
          400: '#998b81',
          500: '#87786d',
          600: '#7a6c62',
          700: '#655852',
          800: '#554a46',
          900: '#483f3c',
          950: '#1a1210',
        },
      },
      fontFamily: {
        aleo: ['Aleo', 'serif'],
        mukta: ['Mukta', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
