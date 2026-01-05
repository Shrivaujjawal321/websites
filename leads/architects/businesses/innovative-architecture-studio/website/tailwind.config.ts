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
        sand: {
          DEFAULT: '#c2b280',
          light: '#faf8f5',
          dark: '#a89968',
        },
        taupe: {
          DEFAULT: '#483c32',
          light: '#6b5d52',
          dark: '#2d241d',
        },
      },
      fontFamily: {
        heading: ['Eczar', 'serif'],
        body: ['Quattrocento Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
