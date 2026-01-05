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
        frenchrose: {
          DEFAULT: '#F64A8A',
          50: '#FEF1F5',
          100: '#FDE3EB',
          200: '#FAC7D8',
          300: '#FA8AB4',
          400: '#F84D8E',
          500: '#F64A8A',
          600: '#F4226F',
          700: '#D31456',
          800: '#C4306A',
          900: '#9E1C4A',
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
      fontFamily: {
        heading: ['var(--font-oranienbaum)', 'serif'],
        body: ['var(--font-nunito)', 'sans-serif'],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
