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
        navy: {
          DEFAULT: "#000080",
          dark: "#000060",
          light: "#0000A0",
        },
        midnight: {
          DEFAULT: "#191970",
          dark: "#101050",
          light: "#252590",
        },
        light: {
          DEFAULT: "#f0f4ff",
          50: "#f8faff",
          100: "#f0f4ff",
          200: "#e0e8ff",
        },
      },
      fontFamily: {
        heading: ['"Crete Round"', "serif"],
        body: ['"Varela Round"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
