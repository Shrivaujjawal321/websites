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
        rose: {
          primary: "#b76e79",
          dusty: "#d4a5a5",
          dark: "#1a1416",
        },
      },
      fontFamily: {
        cinzel: ["Cinzel", "serif"],
        lato: ["Lato", "sans-serif"],
      },
    },
  },
  plugins: [],
}

export default config
