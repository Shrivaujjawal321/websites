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
        mustard: {
          50: '#fffef5',
          100: '#fffce6',
          200: '#fff9cc',
          300: '#fff3a3',
          400: '#ffed7a',
          500: '#ffdb58', // Primary mustard
          600: '#e6c14d',
          700: '#cca742',
          800: '#b38d37',
          900: '#99732c',
        },
        ochre: {
          50: '#fef5e7',
          100: '#fdeacc',
          200: '#fcd5a3',
          300: '#fac07a',
          400: '#f8ab51',
          500: '#cc7722', // Primary ochre
          600: '#b3691e',
          700: '#995b1a',
          800: '#804d16',
          900: '#663f12',
        },
        dark: {
          50: '#f5f3f0',
          100: '#e6e3de',
          200: '#ccc7bd',
          300: '#b3ab9c',
          400: '#998f7b',
          500: '#2a2517', // Primary dark
          600: '#252114',
          700: '#1f1c11',
          800: '#1a180e',
          900: '#14130b',
        },
      },
      fontFamily: {
        heading: ['Lexend', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
