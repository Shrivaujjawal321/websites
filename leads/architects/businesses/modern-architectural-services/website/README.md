# Modern Architectural Services - Next.js Website

A modern, production-ready website built with Next.js 14, TypeScript, and Tailwind CSS featuring stunning UI components and animations.

## Overview

**Business**: Modern Architectural Services
**Location**: Model Town, Delhi NCR
**Experience**: 12+ years
**Specializations**: Commercial Spaces, Healthcare Architecture, Sustainable Architecture

## Design Philosophy

This website embodies the design principles from the System Message, featuring:
- **Bold Typography**: Abril Fatface for headings, Proza Libre for body text
- **Distinctive Color Palette**: ONYX (#353935), CHARCOAL (#1a1a1a), and LIGHT (#f5f5f5)
- **Purposeful Animations**: Vortex (hero), Canvas Reveal (services), Pulse Beams (contact)
- **Human-Centric Design**: Focused on storytelling and user experience

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**:
  - Vortex (Hero animation with simplex-noise)
  - Canvas Reveal Effect (Three.js powered)
  - Pulse Beams (SVG animations with Framer Motion)
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Abril Fatface, Proza Libre)

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with Navbar & Footer
│   ├── page.tsx            # Homepage with Vortex hero
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services with Canvas Reveal
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio showcase
│   ├── contact/
│   │   └── page.tsx        # Contact with Pulse Beams
│   └── globals.css         # Global styles
├── components/
│   ├── ui/
│   │   ├── vortex.tsx              # Vortex animation component
│   │   ├── canvas-reveal-effect.tsx # Canvas reveal component
│   │   └── pulse-beams.tsx         # Pulse beams component
│   ├── navbar.tsx          # Navigation component
│   └── footer.tsx          # Footer component
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── package.json            # Dependencies
├── next.config.js          # Next.js config (output: 'export')
├── tsconfig.json           # TypeScript config
├── tailwind.config.ts      # Tailwind config with custom colors
└── postcss.config.js       # PostCSS config
```

## Features

### Pages

1. **Home** (`/`)
   - Vortex hero animation with brand message
   - Why Choose Us section
   - Services overview
   - Statistics showcase
   - CTA sections

2. **About** (`/about`)
   - Company story and timeline
   - Design philosophy
   - Mission & vision
   - Awards & recognition
   - Professional credentials

3. **Services** (`/services`)
   - Interactive Canvas Reveal service cards
   - Detailed service descriptions
   - Process breakdown
   - Project statistics

4. **Portfolio** (`/portfolio`)
   - Project showcase with filters
   - Project cards with images
   - Client testimonials
   - Statistics

5. **Contact** (`/contact`)
   - Pulse Beams hero animation
   - Contact information cards
   - Contact form
   - FAQ section
   - Map placeholder

### Components

- **Navbar**: Fixed navigation with scroll effect
- **Footer**: Multi-column layout with contact info
- **Vortex**: Particle animation using simplex-noise
- **Canvas Reveal**: Three.js shader effects
- **Pulse Beams**: SVG path animations

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm start
```

## Development

The site is configured for static export (`output: 'export'`), making it deployable to any static hosting service.

```bash
# Development
npm run dev
# Runs on http://localhost:3000

# Production Build
npm run build
# Creates /out directory with static files
```

## Deployment

This site is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting service

The build output is in the `/out` directory after running `npm run build`.

## Customization

### Colors
Edit `tailwind.config.ts` to modify the color palette:
```typescript
colors: {
  onyx: { DEFAULT: "#353935", ... },
  charcoal: { DEFAULT: "#1a1a1a", ... },
  light: { DEFAULT: "#f5f5f5", ... },
}
```

### Fonts
Fonts are loaded via Google Fonts in `app/globals.css`:
- Abril Fatface (headings)
- Proza Libre (body)

### Content
Update content in the respective page files under `/app`.

## SEO

Each page includes metadata for:
- Title tags
- Meta descriptions
- Keywords

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images with Next.js Image component
- Code splitting with App Router
- CSS optimization with Tailwind
- Static export for fast loading

## Contact

**Modern Architectural Services**
Model Town, Delhi NCR
Phone: +91-9922275522
Email: info@modernarchitect.com

## License

© 2024 Modern Architectural Services. All rights reserved.
