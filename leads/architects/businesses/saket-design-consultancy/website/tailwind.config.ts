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
        raisin: {
          black: "#242124",
          dark: "#121012",
          light: "#4A464A",
        },
        cream: "#F5F1E8",
        gold: {
          DEFAULT: "#C9A961",
          light: "#E6D5A8",
        },
      },
      fontFamily: {
        lora: ["Lora", "serif"],
        barlow: ["Barlow", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
