import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        plum: {
          DEFAULT: "#8e4585",
          50: "#faf6f9",
          100: "#f8f0f6",
          200: "#f0e1ed",
          300: "#e3c8de",
          400: "#d1a5c8",
          500: "#b97bad",
          600: "#a05f93",
          700: "#8e4585",
          800: "#743b6d",
          900: "#61345b",
          950: "#3a1b35",
        },
        berry: {
          DEFAULT: "#915c83",
          50: "#faf6f9",
          100: "#f6eff4",
          200: "#efe1eb",
          300: "#e2c9db",
          400: "#cea7c3",
          500: "#b580a5",
          600: "#9d6389",
          700: "#915c83",
          800: "#6d4862",
          900: "#5c3e52",
          950: "#371f2f",
        },
      },
      fontFamily: {
        vidaloka: ["var(--font-vidaloka)", "serif"],
        rubik: ["var(--font-rubik)", "sans-serif"],
      },
    },
  },
  plugins: [],
}
export default config
