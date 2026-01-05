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
        mulberry: {
          DEFAULT: '#C54B8C',
          50: '#F9E8F1',
          100: '#F3D1E3',
          200: '#E8A3C7',
          300: '#DC75AB',
          400: '#D97AAD',
          500: '#C54B8C',
          600: '#8E3666',
          700: '#6B294D',
          800: '#471C33',
          900: '#240E1A',
        },
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
