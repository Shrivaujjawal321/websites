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
        coral: {
          DEFAULT: '#ff7f50',
          50: '#fff5f2',
          100: '#ffe8e0',
          200: '#ffd4c7',
          300: '#ffb8a0',
          400: '#ff9570',
          500: '#ff7f50',
          600: '#ff5e28',
          700: '#f04000',
          800: '#c83600',
          900: '#a02d00',
        },
        peach: {
          DEFAULT: '#ffcba4',
          50: '#fff9f5',
          100: '#fff0e6',
          200: '#ffe4d1',
          300: '#ffd4b5',
          400: '#ffcba4',
          500: '#ffb88a',
          600: '#ffa570',
          700: '#ff8c48',
          800: '#f56f1c',
          900: '#c45600',
        },
        dark: {
          DEFAULT: '#2d1f1a',
          50: '#f5f3f2',
          100: '#e8e3e1',
          200: '#d4cac5',
          300: '#b8aaa3',
          400: '#9a8781',
          500: '#7d6860',
          600: '#635249',
          700: '#4a3d37',
          800: '#3b302b',
          900: '#2d1f1a',
        },
      },
      fontFamily: {
        heading: ['Raleway', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
