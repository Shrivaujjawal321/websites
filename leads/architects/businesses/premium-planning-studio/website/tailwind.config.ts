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
        xanadu: {
          DEFAULT: '#738678',
          50: '#f5f7f6',
          100: '#e6ebe8',
          200: '#cdd7d1',
          300: '#a3b5a8',
          400: '#8fa195',
          500: '#738678',
          600: '#5c6d60',
          700: '#4a5a4f',
          800: '#3d4a42',
          900: '#343d37',
        },
      },
      fontFamily: {
        cardo: ['Cardo', 'serif'],
        quicksand: ['Quicksand', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;
