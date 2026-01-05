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
        zomp: {
          DEFAULT: '#39A78E',
          50: '#C6F0E6',
          100: '#B5EBDE',
          200: '#94E2CE',
          300: '#73D9BE',
          400: '#51D0AE',
          500: '#39A78E',
          600: '#2C8169',
          700: '#257560',
          800: '#1A5143',
          900: '#0D2922',
        },
      },
      fontFamily: {
        heading: ['var(--font-crimson-pro)'],
        body: ['var(--font-red-hat-display)'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'slide-in': 'slideIn 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
