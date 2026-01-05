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
        ebony: {
          DEFAULT: "#555D50",
          50: "#E8EAE7",
          100: "#D9DDD6",
          200: "#BBC2B5",
          300: "#9DA794",
          400: "#7F8C73",
          500: "#555D50",
          600: "#444A40",
          700: "#333730",
          800: "#222520",
          900: "#111210",
        },
      },
      fontFamily: {
        serif: ["Vollkorn", "serif"],
        sans: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
