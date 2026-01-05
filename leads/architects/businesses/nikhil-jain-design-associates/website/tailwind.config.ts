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
        byzantium: {
          DEFAULT: '#702963',
          50: '#F5E8F3',
          100: '#E8D0E4',
          200: '#D1A1C9',
          300: '#B565A7',
          400: '#994785',
          500: '#702963',
          600: '#5A214F',
          700: '#4A1942',
          800: '#3A1434',
          900: '#2A0F26',
          950: '#1A0918',
        },
      },
      fontFamily: {
        italiana: ['Italiana', 'serif'],
        karla: ['Karla', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
