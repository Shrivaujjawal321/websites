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
        // Viridian Green color scheme
        viridian: {
          50: '#f0f9f6',
          100: '#daf2ea',
          200: '#b8e5d7',
          300: '#7DBDA8',
          400: '#5da892',
          500: '#40826D',
          600: '#33685a',
          700: '#2A5A4C',
          800: '#234539',
          900: '#1d3a30',
        },
        primary: {
          DEFAULT: '#40826D',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#2A5A4C',
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#7DBDA8',
          foreground: '#1d3a30',
        },
      },
      fontFamily: {
        heading: ['Marcellus', 'serif'],
        body: ['Mulish', 'sans-serif'],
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
