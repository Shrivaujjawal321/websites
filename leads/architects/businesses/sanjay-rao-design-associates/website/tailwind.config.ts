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
        primary: {
          DEFAULT: '#FAD6A5',
          dark: '#D4A86A',
          light: '#FCE5C5',
        },
        accent: {
          DEFAULT: '#8B5A2B',
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        heading: ['var(--font-aleo)', 'serif'],
        body: ['var(--font-signika)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
