# Dwarka Interior Architects Website

A modern, production-ready Next.js 14 website for Dwarka Interior Architects featuring stunning UI components and a sophisticated design system.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Custom UI Components**:
  - Vortex effect (Hero section)
  - Canvas Reveal Effect (Services)
  - Animated Grid Pattern (Portfolio)

## Design System

### Color Palette
- **Olive**: #808000 (Primary)
- **Khaki**: #c3b091 (Secondary)
- **Beige**: #f5f5dc (Background)

### Typography
- **Headings**: Libre Baskerville (Serif)
- **Body**: Rubik (Sans-serif)

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Homepage with Vortex
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services with Canvas Reveal
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio with Grid Pattern
│   └── contact/
│       └── page.tsx        # Contact form
├── components/
│   ├── ui/
│   │   ├── vortex.tsx
│   │   ├── canvas-reveal-effect.tsx
│   │   └── animated-grid-pattern.tsx
│   ├── navbar.tsx
│   └── footer.tsx
└── lib/
    └── utils.ts            # Utility functions
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This will create a static export in the `out` directory that can be deployed to any static hosting service.

## Deployment

The site is configured for static export (`output: 'export'` in next.config.js) and can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## Business Information

- **Name**: Dwarka Interior Architects
- **Location**: Mayur Vihar, Delhi NCR
- **Experience**: 9 years
- **Projects**: 45+ completed
- **Specializations**: Interior Architecture, Sustainable Architecture, Urban Planning

## License

Copyright © 2024 Dwarka Interior Architects. All rights reserved.
