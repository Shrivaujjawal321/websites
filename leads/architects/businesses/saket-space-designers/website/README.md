# Saket Space Designers - Modern Architecture Website

A stunning, modern website for Saket Space Designers built with Next.js 14, TypeScript, and Tailwind CSS. Features advanced UI components and animations for an exceptional user experience.

## Design Features

### Color Scheme: Alizarin Crimson
- **Primary**: #E32636 (Bold Red)
- **Primary Dark**: #A31C26
- **Primary Light**: #F06B76
- **Background**: #0A0A0A
- **Foreground**: #FAFAFA

### Typography
- **Headings**: Zilla Slab (serif)
- **Body Text**: Overpass (sans-serif)

## Advanced UI Components

### 1. Canvas Reveal Effect
- Interactive hover effect on service cards
- 3D particle animations using Three.js and React Three Fiber
- Custom shader materials for unique visual effects

### 2. Vortex Background
- Dynamic particle system creating flowing vortex animations
- Used in the hero section for an immersive experience
- Powered by Simplex Noise for organic movement

### 3. Animated Tooltip
- Team member profiles with spring physics
- Smooth hover interactions
- Framer Motion powered animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Fonts**: Google Fonts (Zilla Slab, Overpass)
- **Icons**: Lucide React

## Pages

1. **Home** - Hero with Vortex effect, stats, featured projects, team section
2. **About** - Company story, values, mission & vision
3. **Services** - Interactive service cards with Canvas Reveal effect
4. **Portfolio** - Filterable project gallery
5. **Contact** - Contact form and information

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development

Open [http://localhost:3000](http://localhost:3000) to view the website in development mode.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Home page
│   ├── about/
│   ├── services/
│   ├── portfolio/
│   └── contact/
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── ui/
│       ├── canvas-reveal-effect.tsx
│       ├── vortex.tsx
│       └── animated-tooltip.tsx
├── lib/
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## Build & Deploy

This project is configured for static export:

```bash
# Build static files
npm run build

# Output will be in 'out' directory
```

The `output: 'export'` configuration in `next.config.js` generates a fully static website that can be deployed to any hosting service.

## Business Information

- **Company**: Saket Space Designers
- **Location**: Saket, Delhi NCR
- **Phone**: +91-11-86899891
- **Email**: contact@saketspacedesig@gmail.com
- **Experience**: 25 Years
- **Team**: 9 Professional Members
- **Projects**: 130+ Completed

### Services
- Landscape Architecture
- Sustainable Architecture
- Commercial Spaces
- Educational Spaces

## Features

- Fully responsive design
- Modern and bold aesthetic
- Advanced animations and transitions
- Accessible navigation
- SEO optimized
- Fast page loads
- Interactive UI components
- Static site generation for optimal performance

## License

© 2025 Saket Space Designers. All rights reserved.
