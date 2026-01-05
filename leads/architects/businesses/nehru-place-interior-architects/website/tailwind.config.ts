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
        claret: {
          DEFAULT: '#722f37',
          dark: '#5a252c',
          light: '#8a3a44',
        },
        wine: {
          DEFAULT: '#7b3f45',
          dark: '#632f35',
          light: '#935058',
        },
        cream: {
          DEFAULT: '#faf5f5',
          dark: '#f5e8e8',
          light: '#ffffff',
        },
      },
      fontFamily: {
        heading: ['Volkhov', 'serif'],
        body: ['Muli', 'sans-serif'],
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
