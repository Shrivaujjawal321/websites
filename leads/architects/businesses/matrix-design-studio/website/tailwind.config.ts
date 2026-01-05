import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          DEFAULT: "#98ff98",
          50: "#f0fff0",
          100: "#dcffdc",
          200: "#b8ffb8",
          300: "#98ff98",
          400: "#6fff6f",
          500: "#4aff4a",
          600: "#2ee62e",
          700: "#22b822",
          800: "#1d8f1d",
          900: "#186818",
        },
        seafoam: {
          DEFAULT: "#3eb489",
          50: "#f0fdf7",
          100: "#dcfcee",
          200: "#b9f8dc",
          300: "#85efc3",
          400: "#4ddea6",
          500: "#3eb489",
          600: "#27a373",
          700: "#1f825d",
          800: "#1c674b",
          900: "#19543e",
        },
        dark: {
          DEFAULT: "#0f1f1a",
          50: "#f4f7f6",
          100: "#e3e9e7",
          200: "#c7d3cf",
          300: "#a4b5af",
          400: "#7d928a",
          500: "#627670",
          600: "#4d5e58",
          700: "#3f4c47",
          800: "#35403c",
          900: "#2e3734",
          950: "#0f1f1a",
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
        righteous: ["Righteous", "cursive"],
        asap: ["Asap", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
