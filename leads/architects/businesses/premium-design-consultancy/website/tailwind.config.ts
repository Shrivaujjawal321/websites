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
        background: "var(--background)",
        foreground: "var(--foreground)",
        amaranth: {
          DEFAULT: "#E52B50",
          dark: "#A31D3A",
          light: "#F47A94",
          50: "#FEF2F4",
          100: "#FDE6EA",
          200: "#FACCD4",
          300: "#F7B3BF",
          400: "#F47A94",
          500: "#E52B50",
          600: "#A31D3A",
          700: "#8B1932",
          800: "#6D142A",
          900: "#4A0E1C",
        },
      },
      fontFamily: {
        fraunces: ["var(--font-fraunces)", "serif"],
        outfit: ["var(--font-outfit)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
