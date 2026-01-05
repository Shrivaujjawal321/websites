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
        malachite: {
          50: '#e6fef0',
          100: '#c2fcd9',
          200: '#98fb98',
          300: '#5df887',
          400: '#0bda51',
          500: '#0bda51',
          600: '#09b843',
          700: '#046307',
          800: '#035005',
          900: '#023d04',
        },
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        source: ['"Source Sans Pro"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
