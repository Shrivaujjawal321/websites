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
        // Alizarin Crimson color scheme
        primary: {
          DEFAULT: "#E32636",
          dark: "#A31C26",
          light: "#F06B76",
        },
        background: "#0A0A0A",
        foreground: "#FAFAFA",
      },
      fontFamily: {
        heading: ["Zilla Slab", "serif"],
        body: ["Overpass", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
