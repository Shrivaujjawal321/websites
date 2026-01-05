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
        coffee: {
          50: '#F9F6F3',
          100: '#EDE5DC',
          200: '#D9C8B8',
          300: '#C5AB94',
          400: '#B18E70',
          500: '#9B7A5D',
          600: '#6F4E37',
          700: '#4A3424',
          800: '#3A291C',
          900: '#2A1E14',
        },
      },
      fontFamily: {
        bodoni: ['"Bodoni Moda"', 'serif'],
        work: ['"Work Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
