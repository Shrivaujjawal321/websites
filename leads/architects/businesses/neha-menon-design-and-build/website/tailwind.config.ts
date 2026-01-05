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
        crimson: {
          DEFAULT: '#dc143c',
          50: '#fef2f3',
          100: '#fde3e6',
          200: '#fbccd3',
          300: '#f7a5b2',
          400: '#f1738b',
          500: '#e74465',
          600: '#dc143c',
          700: '#b81133',
          800: '#9a1030',
          900: '#83102e',
          950: '#480615',
        },
        scarlet: {
          DEFAULT: '#ff2400',
          50: '#fff1f0',
          100: '#ffe0dd',
          200: '#ffc7c0',
          300: '#ffa094',
          400: '#ff6957',
          500: '#ff2400',
          600: '#ed1c00',
          700: '#c81400',
          800: '#a41400',
          900: '#881705',
          950: '#4a0600',
        },
        dark: {
          DEFAULT: '#1a0a0d',
          50: '#f5f3f4',
          100: '#e8e5e6',
          200: '#d4cfd1',
          300: '#b5adb0',
          400: '#8f8487',
          500: '#73696c',
          600: '#5f565a',
          700: '#4f484b',
          800: '#443e41',
          900: '#3c3739',
          950: '#1a0a0d',
        },
      },
      fontFamily: {
        heading: ['Cormorant', 'serif'],
        body: ['Karla', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
