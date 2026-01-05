import type { Config } from "tailwindcss"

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
        primary: {
          DEFAULT: "#cc7722",
          deep: "#996515",
          light: "#faf6f0",
        },
        ochre: {
          DEFAULT: "#cc7722",
          dark: "#996515",
          light: "#faf6f0",
        },
      },
      fontFamily: {
        heading: ["Gilda Display", "serif"],
        body: ["Sarabun", "sans-serif"],
      },
    },
  },
  plugins: [],
}

export default config
