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
        hunter: {
          DEFAULT: '#355E3B',
          50: '#D8E8DC',
          100: '#C9E0CE',
          200: '#AAD1B3',
          300: '#8BC297',
          400: '#6CB37C',
          500: '#5B8A62',
          600: '#355E3B',
          700: '#2D4F32',
          800: '#234028',
          900: '#1A301F',
          950: '#142516',
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        heading: ['var(--font-prata)', 'serif'],
        body: ['var(--font-asap)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
