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
          50: "#C5CCC7",
          100: "#B9C1BB",
          200: "#A1ACA4",
          300: "#89968C",
          400: "#6D7A71",
          500: "#4D5D53",
          600: "#3A473F",
          700: "#27302B",
          800: "#141A17",
          900: "#010302",
          950: "#000000",
        },
        military: {
          olive: "#6B705C",
          sage: "#A5A58D",
          khaki: "#B7B7A4",
          moss: "#656D4A",
          charcoal: "#414833",
        },
      },
      fontFamily: {
        display: ["var(--font-dm-serif)", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
