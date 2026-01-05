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
        olive: {
          DEFAULT: '#808000',
          50: '#f5f5dc',
          100: '#e8e8b8',
          200: '#d4d494',
          300: '#c0c070',
          400: '#9c9c38',
          500: '#808000',
          600: '#666600',
          700: '#4d4d00',
          800: '#333300',
          900: '#1a1a00',
        },
        khaki: {
          DEFAULT: '#c3b091',
          50: '#f5f5dc',
          100: '#f0e9d8',
          200: '#e6dac6',
          300: '#d9cab3',
          400: '#cdb9a2',
          500: '#c3b091',
          600: '#b39f7f',
          700: '#9d8a6d',
          800: '#87755b',
          900: '#6b5e47',
        },
        beige: {
          DEFAULT: '#f5f5dc',
          50: '#fefef9',
          100: '#fdfdf5',
          200: '#fbfbeb',
          300: '#f9f9e1',
          400: '#f7f7d7',
          500: '#f5f5dc',
          600: '#e8e8c3',
          700: '#d6d6a5',
          800: '#c4c487',
          900: '#a8a862',
        },
      },
      fontFamily: {
        'libre': ['var(--font-libre-baskerville)', 'serif'],
        'rubik': ['var(--font-rubik)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
