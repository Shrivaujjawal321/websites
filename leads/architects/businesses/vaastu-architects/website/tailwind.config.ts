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
        falu: {
          50: '#fef2f2',
          100: '#fde3e3',
          200: '#fbcccc',
          300: '#f8a8a8',
          400: '#f27575',
          500: '#e84747',
          600: '#d42b2b',
          700: '#b22020',
          800: '#801818',
          900: '#5A1010',
          950: '#320909',
        },
        primary: {
          DEFAULT: '#801818',
          dark: '#5A1010',
          light: '#A84040',
        }
      },
      fontFamily: {
        heading: ['Crimson Text', 'serif'],
        body: ['Open Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
