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
        sage: {
          DEFAULT: '#9dc183',
          light: '#b5d4a0',
          dark: '#87ae73',
        },
        eucalyptus: {
          DEFAULT: '#87ae73',
          light: '#9dc183',
          dark: '#6f9860',
        },
        forest: {
          DEFAULT: '#0f1a12',
          light: '#1a2d1f',
          dark: '#070d09',
        },
      },
      fontFamily: {
        unna: ['Unna', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
