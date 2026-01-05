import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cordovan: {
          50: '#fdf4f5',
          100: '#fae8eb',
          200: '#f6d5da',
          300: '#ee9fa9',
          400: '#e4677a',
          500: '#d53f56',
          600: '#893F45', // Primary Cordovan
          700: '#7a2934',
          800: '#66242e',
          900: '#58212a',
          950: '#300e13',
        },
        burgundy: {
          50: '#fdf4f4',
          100: '#fbe8e8',
          200: '#f8d5d7',
          300: '#f1b3b7',
          400: '#e78891',
          500: '#d85f6e',
          600: '#c23d52',
          700: '#a32f43',
          800: '#6d1f2e', // Deep burgundy
          900: '#5c1b27',
          950: '#330c14',
        },
        wine: {
          50: '#fdf3f4',
          100: '#fce7e9',
          200: '#f9d2d8',
          300: '#f4adb9',
          400: '#ec7f93',
          500: '#df4f6b',
          600: '#c93157',
          700: '#a92448',
          800: '#722338', // Wine red
          900: '#681f34',
          950: '#3a0d1a',
        },
      },
      fontFamily: {
        heading: ['Merriweather', 'serif'],
        body: ['Asap', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}

export default config
