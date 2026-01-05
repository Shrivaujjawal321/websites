import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        copper: {
          DEFAULT: "#b87333",
          50: "#fdf8f4",
          100: "#f9ede2",
          200: "#f2d9c3",
          300: "#e8be9b",
          400: "#dc9b6b",
          500: "#d47e48",
          600: "#c86a3d",
          700: "#b87333",
          800: "#925b2f",
          900: "#764b28",
          950: "#3f2614",
        },
        bronze: {
          DEFAULT: "#cd7f32",
          50: "#fdf8f3",
          100: "#f9ede2",
          200: "#f2d9c3",
          300: "#e9be9b",
          400: "#de9b6b",
          500: "#d67f48",
          600: "#cd7f32",
          700: "#b26129",
          800: "#8e4e26",
          900: "#734122",
          950: "#3e2011",
        },
        dark: {
          DEFAULT: "#1c1917",
          50: "#f6f6f5",
          100: "#e7e5e4",
          200: "#d1ccc9",
          300: "#b3aca7",
          400: "#928a83",
          500: "#79716b",
          600: "#6c635e",
          700: "#5a534f",
          800: "#4c4744",
          900: "#423e3c",
          950: "#1c1917",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        fraunces: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-public-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
