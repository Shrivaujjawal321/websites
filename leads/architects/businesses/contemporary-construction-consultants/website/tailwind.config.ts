import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0047FF',
          50: '#E6EEFF',
          100: '#CCE0FF',
          200: '#99C2FF',
          300: '#66A3FF',
          400: '#3385FF',
          500: '#0047FF',
          600: '#0038CC',
          700: '#002A99',
          800: '#001C66',
          900: '#000E33',
        },
        electric: {
          blue: '#0047FF',
          cyan: '#00E5FF',
          indigo: '#1A1AFF',
        },
        dark: {
          DEFAULT: '#0A0A0F',
          50: '#F5F5F7',
          100: '#E8E8EC',
          200: '#CFCFD8',
          300: '#B5B5C4',
          400: '#9C9CB0',
          500: '#83839C',
          600: '#5A5A73',
          700: '#323248',
          800: '#17172B',
          900: '#0A0A0F',
        },
      },
      fontFamily: {
        heading: ['Bebas Neue', 'sans-serif'],
        body: ['Source Sans Pro', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'slide-in': 'slideIn 0.6s ease-out forwards',
        'grid-pulse': 'gridPulse 4s ease-in-out infinite',
        'canvas-reveal': 'canvasReveal 1.2s ease-out forwards',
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
        gridPulse: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.6' },
        },
        canvasReveal: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
