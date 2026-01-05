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
        prussian: {
          DEFAULT: '#003153',
          blue: '#003153',
        },
        ocean: {
          DEFAULT: '#1a5276',
          deep: '#1a5276',
        },
        light: {
          DEFAULT: '#e8f4f8',
          blue: '#e8f4f8',
        },
      },
      fontFamily: {
        heading: ['Merriweather', 'serif'],
        body: ['Fira Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
