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
        rust: {
          50: '#fdf4f1',
          100: '#fbe8e0',
          200: '#f7cfc1',
          300: '#f0ad97',
          400: '#e7816b',
          500: '#dc5f47',
          600: '#c94731',
          700: '#a83627',
          800: '#8b2f24',
          900: '#742b23',
          950: '#3f130e',
        },
        terracotta: {
          50: '#fef6f3',
          100: '#fdebe4',
          200: '#fbd4c4',
          300: '#f7b59a',
          400: '#f28d67',
          500: '#ea6438',
          600: '#d84d27',
          700: '#b53d1e',
          800: '#93351d',
          900: '#79301e',
          950: '#41160c',
        },
        earth: {
          50: '#f9f7f4',
          100: '#f1ebe3',
          200: '#e3d5c5',
          300: '#d0b8a1',
          400: '#bb9679',
          900: '#2d1810',
        }
      },
      fontFamily: {
        heading: ['var(--font-yeseva)'],
        body: ['var(--font-josefin)'],
      },
    },
  },
  plugins: [],
};
export default config;
