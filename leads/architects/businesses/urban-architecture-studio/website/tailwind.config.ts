import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        eigengrau: {
          primary: '#16161D',
          dark: '#0A0A0F',
          light: '#2E2E3A',
          accent: '#4A4A5E',
          muted: '#6B6B82',
        },
      },
      fontFamily: {
        heading: ['"Montagu Slab"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
