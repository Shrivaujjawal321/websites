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
        midnight: {
          DEFAULT: "#191970",
          dark: "#0f0f3f",
          light: "#2d2d8f",
        },
        navy: {
          DEFAULT: "#000080",
          dark: "#000050",
          light: "#0000b0",
        },
        light: {
          DEFAULT: "#e8ecf4",
          dark: "#d0d8e8",
          darker: "#b8c4dc",
        },
      },
      fontFamily: {
        spectral: ["Spectral", "serif"],
        jost: ["Jost", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
