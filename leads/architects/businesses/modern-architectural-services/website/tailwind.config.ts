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
        onyx: {
          DEFAULT: "#353935",
          light: "#4a4e4a",
          dark: "#252825",
        },
        charcoal: {
          DEFAULT: "#1a1a1a",
          light: "#2d2d2d",
          dark: "#0d0d0d",
        },
        light: {
          DEFAULT: "#f5f5f5",
          soft: "#fafafa",
          gray: "#e5e5e5",
        },
      },
      fontFamily: {
        heading: ["var(--font-abril)", "serif"],
        body: ["var(--font-proza)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
