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
        lavender: {
          50: '#faf8fc',
          100: '#f5f0fa',
          200: '#ebe2f5',
          300: '#dcc9eb',
          400: '#c7a7dd',
          500: '#b38bce',
          600: '#967bb6',
          700: '#7d5f9a',
          800: '#68527f',
          900: '#564568',
        },
        violet: {
          DEFAULT: '#8a2be2',
          light: '#a855f7',
          dark: '#6b21a8',
        },
      },
      fontFamily: {
        heading: ['Literata', 'serif'],
        body: ['Work Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
