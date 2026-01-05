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
        primary: {
          DEFAULT: '#E97451',
          dark: '#B85638',
          light: '#F4A384',
        },
        secondary: {
          DEFAULT: '#1A1A1A',
          light: '#2D2D2D',
        },
        accent: {
          DEFAULT: '#FFF5E6',
          dark: '#F5E6D3',
        },
      },
      fontFamily: {
        heading: ['var(--font-gilda)', 'serif'],
        body: ['var(--font-questrial)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
