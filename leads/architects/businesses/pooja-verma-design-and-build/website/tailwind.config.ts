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
        sepia: {
          50: '#FDF8F4',
          100: '#F9EDE0',
          200: '#F0D9C2',
          300: '#E4C3A0',
          400: '#D4A976',
          500: '#B8865A',
          600: '#704214',
          700: '#5A3410',
          800: '#4A2C0D',
          900: '#3A230A',
          950: '#2A1907',
        },
      },
      fontFamily: {
        heading: ['Merriweather', 'serif'],
        body: ['Work Sans', 'sans-serif'],
      },
      backgroundImage: {
        'sepia-gradient': 'linear-gradient(135deg, #704214 0%, #4A2C0D 100%)',
        'sepia-gradient-light': 'linear-gradient(135deg, #B8865A 0%, #704214 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
