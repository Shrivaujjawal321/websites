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
        bronze: {
          50: '#faf9f5',
          100: '#f0ede3',
          200: '#e3ddc7',
          300: '#d4c9a3',
          400: '#B8A84F', // light accent
          500: '#665D1E', // primary
          600: '#534a18',
          700: '#3D3711', // dark
          800: '#2d2a0d',
          900: '#1f1d09',
          950: '#0f0e05',
        },
      },
      fontFamily: {
        bodoni: ['"Bodoni Moda"', 'serif'],
        sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;
