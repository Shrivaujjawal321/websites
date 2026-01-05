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
        gold: {
          DEFAULT: '#c9a959',
          light: '#d4b66d',
          dark: '#b89745',
        },
        cream: {
          DEFAULT: '#f5f0e6',
          light: '#faf7ef',
          dark: '#ebe3d1',
        },
        dark: {
          DEFAULT: '#2a2520',
          light: '#3d352e',
          darker: '#1a1714',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-nunito)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
