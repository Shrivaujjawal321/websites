import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        verdigris: {
          DEFAULT: "#43B3AE",
          50: "#E8F7F6",
          100: "#D1EFED",
          200: "#A3DFDB",
          300: "#75CFC9",
          400: "#43B3AE",
          500: "#359089",
          600: "#2A6D69",
          700: "#1F4A48",
          800: "#142727",
          900: "#0A1414",
        },
        teal: {
          DEFAULT: "#2DD4BF",
          50: "#F0FDFA",
          100: "#CCFBF1",
          200: "#99F6E4",
          300: "#5EEAD4",
          400: "#2DD4BF",
          500: "#14B8A6",
          600: "#0D9488",
          700: "#0F766E",
          800: "#115E59",
          900: "#134E4A",
        },
      },
      fontFamily: {
        heading: ['"Crimson Pro"', "serif"],
        body: ['"IBM Plex Sans"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
