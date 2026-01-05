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
        indigo: {
          DEFAULT: "#4b0082",
          50: "#f5f0fa",
          100: "#ead5f5",
          200: "#d5abeb",
          300: "#bf80e1",
          400: "#aa56d7",
          500: "#952bcd",
          600: "#7a22aa",
          700: "#5f1a87",
          800: "#4b0082",
          900: "#30004f",
          950: "#1a002c",
        },
        slate: {
          blue: "#6a5acd",
        },
      },
      fontFamily: {
        oswald: ["Oswald", "sans-serif"],
        questrial: ["Questrial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
