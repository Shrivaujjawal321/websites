# Canvas Associates - Next.js 14 Website

A modern, responsive architectural portfolio website for Canvas Associates built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling with custom ZINC/CHARCOAL/COPPER color scheme
- **Framer Motion** for smooth animations
- **Bodoni Moda & Barlow** typography
- **Background Paths & Pulse Beams** UI components
- Fully responsive design
- Static site export ready

## Color Scheme

- **Primary**: Zinc/Charcoal tones (#2c2c2c, #18181b)
- **Accent**: Copper (#b87333)
- **Background**: Zinc-50 to Zinc-100

## Typography

- **Headings**: Bodoni Moda (serif)
- **Body**: Barlow (sans-serif)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

```bash
npm run build
```

This creates a static export in the `out` directory.

### Start Production Server

```bash
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Navbar & Footer
│   ├── page.tsx            # Home page
│   ├── about/              # About page
│   ├── services/           # Services page
│   ├── portfolio/          # Portfolio page
│   ├── contact/            # Contact page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── ui/                 # UI components
│       ├── button.tsx
│       ├── background-paths.tsx
│       └── pulse-beams.tsx
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   └── images/             # Image assets
└── ...config files

```

## Pages

1. **Home** - Hero with Background Paths, featured projects, services preview
2. **About** - Company story, credentials, philosophy
3. **Services** - Heritage Conservation & Sustainable Architecture details
4. **Portfolio** - Project showcase with categories and stats
5. **Contact** - Contact form with Pulse Beams animation

## Business Information

- **Name**: Canvas Associates
- **Location**: Vasant Vihar, Delhi NCR
- **Phone**: +91-11-41349438
- **Email**: contact@canvasassociate@outlook.com
- **Experience**: 17 years
- **Specializations**: Heritage Conservation, Sustainable Architecture
- **Projects**: 93+ completed
- **Team**: 9 professionals

## Components

### Background Paths
Animated SVG paths that create flowing background patterns with copper accents.

### Pulse Beams
Animated beam connections with gradient effects for the contact page hero section.

### Button
Customizable button component with variants (default, secondary, outline, ghost).

## License

Copyright 2025 Canvas Associates. All rights reserved.
