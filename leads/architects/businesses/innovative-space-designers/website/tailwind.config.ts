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
        mocha: {
          DEFAULT: '#967969',
          50: '#f9f6f3',
          100: '#ece5df',
          200: '#d9cbc0',
          300: '#c3aa9a',
          400: '#ad8975',
          500: '#967969',
          600: '#7d6154',
          700: '#654e43',
          800: '#4d3b33',
          900: '#3c2415',
        },
        espresso: {
          DEFAULT: '#3c2415',
          light: '#654e43',
          dark: '#2a1a0f',
        },
        cream: {
          DEFAULT: '#f9f6f3',
          dark: '#ece5df',
        },
      },
      fontFamily: {
        heading: ['"Sorts Mill Goudy"', 'serif'],
        body: ['Gudea', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
