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
        smaragdine: {
          50: '#e8fff3',
          100: '#c2ffe0',
          200: '#8bffc9',
          300: '#50C878',
          400: '#3bb063',
          500: '#2a9d51',
          600: '#1f7d42',
          700: '#1a6336',
          800: '#184f2d',
          900: '#154126',
          950: '#062412',
        },
      },
      fontFamily: {
        heading: ['var(--font-libre-baskerville)', 'serif'],
        body: ['var(--font-rubik)', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
export default config;
