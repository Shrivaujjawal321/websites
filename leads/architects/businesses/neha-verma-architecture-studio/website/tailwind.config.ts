import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pewter: {
          DEFAULT: '#899499',
          50: '#f5f6f7',
          100: '#e5e7e9',
          200: '#cbd0d3',
          300: '#a4acb1',
          400: '#899499',
          500: '#71797e',
          600: '#5f656a',
          700: '#4f5458',
          800: '#44484b',
          900: '#3c3f41',
        },
        steel: {
          DEFAULT: '#71797e',
          50: '#f5f6f7',
          100: '#e8eaeb',
          200: '#d4d7da',
          300: '#b3b9bd',
          400: '#8d949a',
          500: '#71797e',
          600: '#62696e',
          700: '#53585c',
          800: '#484c4f',
          900: '#3f4244',
        },
      },
      fontFamily: {
        domine: ['Domine', 'serif'],
        sans: ['Open Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
