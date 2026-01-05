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
        platinum: {
          DEFAULT: '#e5e4e2',
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#eeeeee',
          300: '#e5e4e2',
          400: '#d4d3d1',
          500: '#c3c2c0',
          600: '#9e9d9b',
          700: '#7a7976',
          800: '#555451',
          900: '#2d2c2a',
        },
        silver: {
          DEFAULT: '#c0c0c0',
          50: '#fafafa',
          100: '#f0f0f0',
          200: '#e0e0e0',
          300: '#d0d0d0',
          400: '#c0c0c0',
          500: '#a8a8a8',
          600: '#909090',
          700: '#787878',
          800: '#606060',
          900: '#484848',
        },
        dark: {
          DEFAULT: '#1a1a1a',
          50: '#f5f5f5',
          100: '#e0e0e0',
          200: '#c0c0c0',
          300: '#a0a0a0',
          400: '#808080',
          500: '#606060',
          600: '#484848',
          700: '#303030',
          800: '#1a1a1a',
          900: '#0a0a0a',
        },
      },
      fontFamily: {
        heading: ['"Fjalla One"', 'sans-serif'],
        body: ['"Average Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
