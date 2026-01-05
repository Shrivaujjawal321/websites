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
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#32cd32",
          foreground: "#1a2e1a",
        },
        chartreuse: {
          DEFAULT: "#7fff00",
          light: "#9fff4d",
          dark: "#5fbf00",
        },
        dark: {
          DEFAULT: "#1a2e1a",
          light: "#2d4a2d",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
      },
      fontFamily: {
        heading: ['"Alfa Slab One"', 'cursive'],
        body: ['"Exo 2"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
