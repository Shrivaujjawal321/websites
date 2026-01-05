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
        primary: {
          DEFAULT: '#915F6D',
          dark: '#6A454F',
          light: '#B8899A',
        },
        mauve: {
          50: '#faf8f9',
          100: '#f5f0f2',
          200: '#ebe2e6',
          300: '#dcccd2',
          400: '#c7adb7',
          500: '#B8899A',
          600: '#915F6D',
          700: '#6A454F',
          800: '#563943',
          900: '#4a323a',
        },
      },
      fontFamily: {
        display: ['Rozha One', 'serif'],
        sans: ['Encode Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
