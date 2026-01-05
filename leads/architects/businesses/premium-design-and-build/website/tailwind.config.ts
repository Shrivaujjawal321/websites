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
        feldgrau: {
          DEFAULT: "#4D5D53",
          50: "#E8EBE9",
          100: "#D1D7D3",
          200: "#A3AFA7",
          300: "#7A8A80",
          400: "#5F6E65",
          500: "#4D5D53",
          600: "#3D4A42",
          700: "#2E3832",
          800: "#1F2521",
          900: "#0F1311",
        },
      },
      fontFamily: {
        heading: ["Vollkorn", "serif"],
        body: ["Fira Sans", "sans-serif"],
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
