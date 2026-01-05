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
        // AUBERGINE/EGGPLANT color scheme
        aubergine: {
          50: '#faf5f9',
          100: '#f4eaf2',
          200: '#ead5e7',
          300: '#dab3d4',
          400: '#c385ba',
          500: '#ac5fa0',
          600: '#914383',
          700: '#79366b',
          800: '#65305a',
          900: '#552b4c',
          950: '#35162d',
        },
        eggplant: {
          DEFAULT: '#614051',
          light: '#8b5a73',
          dark: '#3d2633',
        },
        plum: {
          DEFAULT: '#9b7fa6',
          light: '#c4afd1',
          dark: '#6d5177',
        },
        mauve: {
          DEFAULT: '#d4c5d9',
          light: '#e8dfe8',
          dark: '#a895b0',
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        heading: ['var(--font-alegreya)', 'serif'],
        body: ['var(--font-quattrocento)', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(3rem, 10vw, 6rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h1': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h2': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'h3': ['clamp(1.5rem, 3vw, 2rem)', { lineHeight: '1.3' }],
        'body': ['clamp(1rem, 2vw, 1.125rem)', { lineHeight: '1.7' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-in': 'slideIn 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-40px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
