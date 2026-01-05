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
          DEFAULT: "#6A7BA2",
          dark: "#3D4F7C",
          light: "#A9B8D4",
        },
        dustyBlue: {
          50: "#f0f3f8",
          100: "#dde4f0",
          200: "#c3cfe3",
          300: "#A9B8D4",
          400: "#8c9ec4",
          500: "#6A7BA2",
          600: "#5a6a8f",
          700: "#4a5776",
          800: "#3D4F7C",
          900: "#2d3a5a",
        },
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        body: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
