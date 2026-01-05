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
        moss: {
          DEFAULT: "#5a6f52",
          50: "#f4f6f3",
          100: "#e7ebe5",
          200: "#d0d7cc",
          300: "#aab8a4",
          400: "#809476",
          500: "#5a6f52",
          600: "#465740",
          700: "#384533",
          800: "#2e382b",
          900: "#272f25",
        },
        earth: {
          DEFAULT: "#8b7355",
          50: "#f7f4f1",
          100: "#ede7df",
          200: "#dccec0",
          300: "#c6ae99",
          400: "#b08f73",
          500: "#8b7355",
          600: "#745d46",
          700: "#5e4a39",
          800: "#4e3e31",
          900: "#43362b",
        },
        cream: {
          DEFAULT: "#f4f1ea",
          50: "#f8f7f4",
          100: "#f4f1ea",
          200: "#e8e2d5",
          300: "#d9cdb8",
          400: "#c8b599",
          500: "#b5996f",
          600: "#a6855f",
          700: "#8a6d4f",
          800: "#715a44",
          900: "#5c4a38",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        bitter: ["var(--font-bitter)", "serif"],
        karla: ["var(--font-karla)", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
