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
        charcoal: {
          DEFAULT: '#36454f',
          50: '#f5f6f7',
          100: '#e4e7e9',
          200: '#cbd0d4',
          300: '#a5adb4',
          400: '#798490',
          500: '#5e6975',
          600: '#4f5660',
          700: '#36454f',
          800: '#323c44',
          900: '#2d353b',
        },
        smoke: {
          DEFAULT: '#708090',
          50: '#f6f7f8',
          100: '#e9ebec',
          200: '#d8dade',
          300: '#bcc2c8',
          400: '#9ba3ad',
          500: '#828c98',
          600: '#708090',
          700: '#616a77',
          800: '#515763',
          900: '#454952',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        sans: ['Barlow', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
