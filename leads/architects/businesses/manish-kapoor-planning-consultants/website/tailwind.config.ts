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
        cerulean: {
          DEFAULT: "#007ba7",
          50: "#f0f8ff",
          100: "#e0f2fe",
          200: "#b9e6fe",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#00bfff",
          600: "#007ba7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
      },
      fontFamily: {
        arvo: ["var(--font-arvo)", "serif"],
        lato: ["var(--font-lato)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
