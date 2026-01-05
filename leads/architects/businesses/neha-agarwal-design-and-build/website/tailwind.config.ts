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
        marigold: {
          DEFAULT: '#eba832',
          50: '#fef9ee',
          100: '#fdf1d7',
          200: '#fae0ae',
          300: '#f7c97b',
          400: '#f4a846',
          500: '#eba832',
          600: '#d68417',
          700: '#b26315',
          800: '#904e19',
          900: '#764118',
        },
        saffron: {
          DEFAULT: '#f4c430',
          50: '#fefbeb',
          100: '#fdf3c7',
          200: '#fbe68a',
          300: '#f9d54d',
          400: '#f4c430',
          500: '#eea609',
          600: '#d37e05',
          700: '#ab5907',
          800: '#8c450d',
          900: '#74380f',
        },
        dark: {
          DEFAULT: '#1a1508',
          50: '#faf9f7',
          100: '#e8e5dd',
          200: '#d1cabb',
          300: '#a8a089',
          400: '#7d7256',
          500: '#615636',
          600: '#4d442b',
          700: '#3d3521',
          800: '#2a2413',
          900: '#1a1508',
        },
      },
      fontFamily: {
        heading: ['var(--font-lustria)', 'serif'],
        body: ['var(--font-nunito)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
