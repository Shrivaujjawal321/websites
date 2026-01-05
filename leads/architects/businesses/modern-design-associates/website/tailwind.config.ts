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
        brick: {
          DEFAULT: '#cb4154',
          50: '#fef2f3',
          100: '#fde6e8',
          200: '#fad0d6',
          300: '#f6a8b4',
          400: '#f0758b',
          500: '#e54963',
          600: '#cb4154',
          700: '#ab2a44',
          800: '#8f263f',
          900: '#7a243c',
          950: '#44101d',
        },
        terracotta: {
          DEFAULT: '#e2725b',
          50: '#fef6f3',
          100: '#fdebe4',
          200: '#fbd5c8',
          300: '#f8b7a2',
          400: '#f38f6f',
          500: '#e2725b',
          600: '#d0543b',
          700: '#ae4330',
          800: '#8f392c',
          900: '#763229',
          950: '#401713',
        },
        dark: {
          DEFAULT: '#1a1210',
          50: '#f6f5f4',
          100: '#e7e5e3',
          200: '#d1ccc8',
          300: '#b2aaa4',
          400: '#948980',
          500: '#7d7166',
          600: '#675e54',
          700: '#554d46',
          800: '#49423c',
          900: '#3f3935',
          950: '#1a1210',
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      fontFamily: {
        sanchez: ['var(--font-sanchez)', 'serif'],
        ruda: ['var(--font-ruda)', 'sans-serif'],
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
