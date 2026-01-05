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
        midnight: {
          DEFAULT: '#1e3a5f',
          50: '#e8eef5',
          100: '#d1dde9',
          200: '#a3bbd4',
          300: '#7699be',
          400: '#4877a9',
          500: '#1e3a5f',
          600: '#182e4c',
          700: '#122339',
          800: '#0c1726',
          900: '#060b13',
        },
        steel: {
          DEFAULT: '#6b7d8c',
          50: '#f2f4f6',
          100: '#e5e9ed',
          200: '#cbd3db',
          300: '#b1bdc9',
          400: '#97a7b7',
          500: '#6b7d8c',
          600: '#566470',
          700: '#404b54',
          800: '#2b3238',
          900: '#15191c',
        },
      },
      fontFamily: {
        outfit: ['var(--font-outfit)', 'sans-serif'],
        source: ['var(--font-source)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
