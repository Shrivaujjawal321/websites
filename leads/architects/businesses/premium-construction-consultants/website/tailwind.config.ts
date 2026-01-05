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
        indanthrone: {
          DEFAULT: "#234F78",
          dark: "#152F49",
          light: "#5A8AB5",
          50: "#E8F0F7",
          100: "#C5DCEC",
          200: "#9FC7E0",
          300: "#79B2D4",
          400: "#5A9DC9",
          500: "#234F78",
          600: "#1F4669",
          700: "#1A3B59",
          800: "#152F49",
          900: "#0F2339",
        },
      },
      fontFamily: {
        spectral: ["Spectral", "serif"],
        assistant: ["Assistant", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
