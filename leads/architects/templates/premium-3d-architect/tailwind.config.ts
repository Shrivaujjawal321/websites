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
        raisin: {
          black: "#121012",
          dark: "#1a1718",
          DEFAULT: "#242124",
          light: "#3a373a",
          lighter: "#4a464a",
        },
        gold: {
          dark: "#8B7355",
          DEFAULT: "#C9A961",
          light: "#E6D5A8",
          pale: "#F5EDD8",
        },
        cream: {
          DEFAULT: "#F5F1E8",
          muted: "#B8B4AC",
          dark: "#8A8680",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        accent: ['"Space Grotesk"', 'monospace'],
      },
      fontSize: {
        'display-xl': ['6rem', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-lg': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['2.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
      },
      boxShadow: {
        'gold': '0 0 20px rgba(201, 169, 97, 0.15)',
        'gold-lg': '0 0 40px rgba(201, 169, 97, 0.25)',
        'gold-glow': '0 0 60px rgba(201, 169, 97, 0.4)',
        'luxury': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A961 0%, #E6D5A8 50%, #C9A961 100%)',
        'dark-gradient': 'linear-gradient(180deg, #121012 0%, #1a1718 50%, #121012 100%)',
        'radial-gold': 'radial-gradient(circle at center, rgba(201,169,97,0.15) 0%, transparent 70%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-gold': 'pulse-gold 2s ease-in-out infinite',
        'line-draw': 'line-draw 2s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(201,169,97,0.2)' },
          '100%': { boxShadow: '0 0 40px rgba(201,169,97,0.4)' },
        },
        'pulse-gold': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
