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
        primary: {
          DEFAULT: "#ffbf00",
          light: "#ffd700",
          dark: "#d9a000",
        },
        gold: "#ffd700",
        amber: "#ffbf00",
        dark: {
          DEFAULT: "#1a1708",
          light: "#2d2610",
        },
      },
      fontFamily: {
        heading: ['"Playfair Display SC"', 'serif'],
        body: ['Cantarell', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
