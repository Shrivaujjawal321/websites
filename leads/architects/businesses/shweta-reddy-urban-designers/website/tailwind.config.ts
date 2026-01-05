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
        copper: {
          DEFAULT: '#CB6D51',
          50: '#F9EBE7',
          100: '#F3D7CF',
          200: '#E9B5A3',
          300: '#DF9377',
          400: '#D5804B',
          500: '#CB6D51',
          600: '#B35A3F',
          700: '#9A4E38',
          800: '#7D3E2D',
          900: '#5F2E22',
          950: '#4A2419',
        },
        accent: {
          light: '#E09B84',
          DEFAULT: '#CB6D51',
          dark: '#9A4E38',
        }
      },
      fontFamily: {
        heading: ['Rokkitt', 'serif'],
        body: ['Muli', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
