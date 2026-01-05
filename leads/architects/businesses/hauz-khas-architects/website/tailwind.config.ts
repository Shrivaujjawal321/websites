import type { Config } from "tailwindcss";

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
        tangerine: {
          50: '#fff5ed',
          100: '#ffe8d5',
          200: '#ffceaa',
          300: '#ffac74',
          400: '#ff9966',
          500: '#ff6600',
          600: '#f04e00',
          700: '#c73c02',
          800: '#9e300b',
          900: '#7f2a0c',
        },
        primary: {
          DEFAULT: '#ff9966',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#ff6600',
          foreground: '#ffffff',
        },
        dark: {
          DEFAULT: '#1a1512',
          foreground: '#ffffff',
        },
        background: '#ffffff',
        foreground: '#1a1512',
        card: {
          DEFAULT: '#ffffff',
          foreground: '#1a1512',
        },
        popover: {
          DEFAULT: '#ffffff',
          foreground: '#1a1512',
        },
        muted: {
          DEFAULT: '#f5f5f5',
          foreground: '#6b7280',
        },
        accent: {
          DEFAULT: '#fff5ed',
          foreground: '#1a1512',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#ffffff',
        },
        border: '#e5e7eb',
        input: '#e5e7eb',
        ring: '#ff9966',
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
      },
      fontFamily: {
        cardo: ['Cardo', 'serif'],
        karla: ['Karla', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
