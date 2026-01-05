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
        moonstone: {
          primary: "#3AA8C1",
          dark: "#267A8D",
          light: "#6DC4D6",
          pale: "#A5E0EA",
          DEFAULT: "#3AA8C1",
        },
        neutral: {
          50: "#F8FAFB",
          100: "#F1F5F7",
          200: "#E4EBF0",
          300: "#D0DCE3",
          400: "#A8BAC5",
          500: "#7D91A0",
          600: "#5C6F7D",
          700: "#3E4E59",
          800: "#2A3942",
          900: "#1A242C",
          950: "#0F1519",
        },
      },
      fontFamily: {
        bitter: ["var(--font-bitter)", "serif"],
        hind: ["var(--font-hind)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-moonstone": "linear-gradient(135deg, #3AA8C1 0%, #267A8D 100%)",
        "gradient-moonstone-light": "linear-gradient(135deg, #6DC4D6 0%, #3AA8C1 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-in-out",
        "fade-up": "fadeUp 0.8s ease-out",
        "slide-in": "slideIn 0.5s ease-out",
        "scale-in": "scaleIn 0.4s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
