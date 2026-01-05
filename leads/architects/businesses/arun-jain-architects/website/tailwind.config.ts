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
        background: "#0a0a0a",
        foreground: "#fafafa",
        primary: {
          DEFAULT: "#DC143C",
          50: "#FEF2F3",
          100: "#FDE6E8",
          200: "#FBC9CE",
          300: "#F89BA5",
          400: "#F45D6F",
          500: "#DC143C",
          600: "#C41135",
          700: "#A30E2D",
          800: "#850C25",
          900: "#6B0A1E",
          950: "#3A0510",
        },
        secondary: {
          DEFAULT: "#8B0000",
          50: "#FEF2F2",
          100: "#FEE2E2",
          200: "#FECACA",
          300: "#FCA5A5",
          400: "#F87171",
          500: "#EF4444",
          600: "#DC2626",
          700: "#B91C1C",
          800: "#8B0000",
          900: "#7F1D1D",
          950: "#450A0A",
        },
        accent: {
          DEFAULT: "#B22222",
          light: "#CD5C5C",
          dark: "#8B0000",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"Source Sans Pro"', 'sans-serif'],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
