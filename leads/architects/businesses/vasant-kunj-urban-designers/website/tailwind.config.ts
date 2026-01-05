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
        background: '#FDFAF7',
        foreground: '#2C1810',
        primary: {
          DEFAULT: '#D2691E',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#8B4513',
          foreground: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#CD853F',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#F5E6D3',
          foreground: '#6B4423',
        },
        border: '#E8D4BF',
      },
      fontFamily: {
        heading: ['Spectral', 'serif'],
        body: ['Work Sans', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config
