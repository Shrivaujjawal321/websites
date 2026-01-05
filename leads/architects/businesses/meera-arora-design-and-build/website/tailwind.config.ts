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
        wisteria: {
          primary: "#c9a0dc",
          deep: "#9b59b6",
          dark: "#1a0f1e",
          light: "#e8d5f0",
          accent: "#d4a5e8",
        },
      },
      fontFamily: {
        heading: ['var(--font-marcellus)', 'serif'],
        body: ['var(--font-hind)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;
