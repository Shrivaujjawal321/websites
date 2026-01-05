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
        fern: {
          50: '#f5f8f4',
          100: '#e8f0e5',
          200: '#d1e1cc',
          300: '#a9caa0',
          400: '#7ba36e',
          500: '#4f7942',
          600: '#3d6033',
          700: '#33522b',
          800: '#2a4023',
          900: '#23351e',
        },
        primary: '#4f7942',
        secondary: '#33522b',
        accent: '#7ba36e',
      },
      fontFamily: {
        heading: ['"Libre Caslon Text"', 'serif'],
        body: ['"PT Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
