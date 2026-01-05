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
        ivory: {
          DEFAULT: '#fffff0',
          50: '#fffff0',
          100: '#fefef0',
          200: '#fdfde6',
        },
        warm: {
          white: '#faf7f2',
          cream: '#f5f2ed',
          beige: '#e8e4dd',
        },
        dark: {
          text: '#1a1a1a',
          900: '#1a1a1a',
          800: '#2d2d2d',
          700: '#404040',
        },
        accent: {
          bronze: '#cd7f32',
          gold: '#d4af37',
          terracotta: '#e07856',
        }
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        worksans: ['var(--font-worksans)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
