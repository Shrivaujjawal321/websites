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
          DEFAULT: "#4682b4",
          light: "#5a9cd6",
          dark: "#326a94",
        },
        metallic: {
          DEFAULT: "#b0c4de",
          light: "#c8d9f0",
          dark: "#98afcc",
        },
        dark: {
          DEFAULT: "#1a2633",
          light: "#2c3e50",
          darker: "#0f1a26",
        },
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        manrope: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
