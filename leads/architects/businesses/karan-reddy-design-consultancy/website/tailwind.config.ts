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
        ash: {
          DEFAULT: '#b2beb5',
          50: '#f5f6f6',
          100: '#e5e7e6',
          200: '#cdd1ce',
          300: '#b2beb5',
          400: '#8c9a91',
          500: '#6f7d74',
          600: '#5a665d',
          700: '#4a534c',
          800: '#3e4540',
          900: '#363c38',
        },
        pewter: {
          DEFAULT: '#595959',
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#595959',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
        },
        dark: {
          DEFAULT: '#1e1e1e',
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#4f4f4f',
          700: '#3d3d3d',
          800: '#2a2a2a',
          900: '#1e1e1e',
        },
      },
      fontFamily: {
        chivo: ['Chivo', 'sans-serif'],
        catamaran: ['Catamaran', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
