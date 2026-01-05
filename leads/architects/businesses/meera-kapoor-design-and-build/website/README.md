# Meera Kapoor Design & Build - Next.js Website

A modern, production-ready website for Meera Kapoor Design & Build architecture firm, built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS with custom CYAN/AQUAMARINE theme
- Framer Motion animations
- Responsive design
- Static site generation (SSG)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This will generate a static export in the `out` directory.

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/
│   ├── ui/                # UI components (Background Boxes, Paths, Tooltip)
│   ├── navbar.tsx         # Navigation component
│   └── footer.tsx         # Footer component
├── lib/
│   └── utils.ts           # Utility functions
└── public/                # Static assets
```

## Color Scheme

- Primary: CYAN (#00ffff)
- Accent: AQUAMARINE (#7fffd4)
- Dark: #0a1a1a

## Typography

- Headings: Rozha One
- Body: Didact Gothic

## License

Private - All rights reserved by Meera Kapoor Design & Build
