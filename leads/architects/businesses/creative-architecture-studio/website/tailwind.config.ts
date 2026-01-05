import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'deep-plum': {
          50: '#faf5f7',
          100: '#f5ebef',
          200: '#ead6df',
          300: '#d9b3c3',
          400: '#c388a0',
          500: '#a85f7e',
          600: '#8d4463',
          700: '#6b2e4a',
          800: '#4a1f33',
          900: '#2d1220',
          950: '#1a0a12',
        },
        'gold': {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#d4a017',
          600: '#b8860b',
          700: '#8b6914',
          800: '#705213',
          900: '#5a4211',
        },
      },
      fontFamily: {
        'vollkorn': ['Vollkorn', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
