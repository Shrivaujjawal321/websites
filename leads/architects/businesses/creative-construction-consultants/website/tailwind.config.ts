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
        charcoal: {
          50: '#f5f5f5',
          100: '#e8e8e8',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
          950: '#1a1a1a',
        },
        coral: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#ffcdd2',
          300: '#ffa4af',
          400: '#ff7589',
          500: '#ff4d67',
          600: '#ff2549',
          700: '#e6003d',
          800: '#c20037',
          900: '#a00532',
          950: '#5a0019',
        },
      },
      fontFamily: {
        cardo: ['Cardo', 'serif'],
        fira: ['Fira Sans', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'grid-fade': 'gridFade 2s ease-in-out infinite',
        'beam': 'beam 8s linear infinite',
      },
      keyframes: {
        gridFade: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.5' },
        },
        beam: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern': 'linear-gradient(to right, rgba(255, 77, 103, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 77, 103, 0.1) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

export default config;
