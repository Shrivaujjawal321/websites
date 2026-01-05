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
        terracotta: {
          50: '#fdf8f6',
          100: '#f9ede8',
          200: '#f3dbd1',
          300: '#e8bfae',
          400: '#d99a83',
          500: '#c97a5f',
          600: '#b8604a',
          700: '#9a4d3d',
          800: '#7f4136',
          900: '#6a3930',
          950: '#381c18',
        },
        clay: {
          50: '#faf6f3',
          100: '#f3ebe4',
          200: '#e6d4c7',
          300: '#d5b8a2',
          400: '#c4997c',
          500: '#b8815f',
          600: '#aa6f53',
          700: '#8e5a45',
          800: '#744a3b',
          900: '#5f3e32',
          950: '#321f19',
        },
      },
      fontFamily: {
        spectral: ['var(--font-spectral)', 'serif'],
        poppins: ['var(--font-poppins)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
