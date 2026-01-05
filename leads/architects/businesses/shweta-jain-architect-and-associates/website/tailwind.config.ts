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
        persianrose: {
          DEFAULT: '#FE28A2',
          50: '#FFF0F9',
          100: '#FFE0F3',
          200: '#FFC9EA',
          300: '#FFB0E0',
          400: '#FF6DC4',
          500: '#FE28A2',
          600: '#E51D8E',
          700: '#C41E7E',
          800: '#9B1865',
          900: '#6D1148',
          950: '#4A0C30',
        },
      },
      fontFamily: {
        heading: ['"Tenor Sans"', 'serif'],
        body: ['Catamaran', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;
