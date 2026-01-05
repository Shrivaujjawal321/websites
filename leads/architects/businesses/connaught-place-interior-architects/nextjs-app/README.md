# Connaught Place Interior Architects - Next.js 14 Application

A modern, elegant Next.js 14 application for Connaught Place Interior Architects, featuring a sophisticated burgundy/wine red color scheme and premium typography.

## Features

### Design System
- **Color Scheme**: Burgundy/Wine Red palette with carefully crafted gradients
- **Typography**:
  - Headings: Cinzel (serif) - Elegant and timeless
  - Body: Lato (sans-serif) - Clean and readable
- **Components**:
  - Background Paths - Animated SVG paths creating dynamic backgrounds
  - Animated Grid - Interactive grid with hover effects
  - Custom Button components with multiple variants

### Pages
1. **Home** - Hero section with animated grid, services overview, featured projects, stats, and CTA
2. **About** - Company story, credentials, core values, and mission with background paths hero
3. **Services** - Comprehensive service descriptions with detailed features and process overview
4. **Portfolio** - Filterable project gallery with categories and detailed project cards
5. **Contact** - Contact form, info cards, and interactive elements

### Technical Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom configuration
- **Animations**: Framer Motion
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Build**: Static export (`output: 'export'`)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. The static site will be exported to the `out/` directory

## Project Structure

```
nextjs-app/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── background-paths.tsx
│   │   └── animated-grid.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── images/
│       ├── hero-bg.png
│       ├── about-hero.png
│       ├── project-1.png
│       ├── project-2.png
│       ├── project-3.png
│       ├── project-4.png
│       └── cta-bg.png
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Color Palette

### Burgundy
- 50: #fdf2f4
- 100: #fce7eb
- 700: #a8204a (Primary)
- 800: #8b1d42
- 900: #751c3e
- 950: #410a1e

### Wine
- 600: #c93060
- 700: #aa224d
- 800: #8f1f45
- 900: #791d3f

## Design Philosophy

This application follows the UI aesthetics guidelines from the system message:

1. **Typography**: Uses distinctive character-rich typefaces (Cinzel + Lato) that tell a story
2. **Color**: Committed burgundy/wine red aesthetic that avoids generic palettes
3. **Motion**: Purposeful animations that enhance storytelling (Framer Motion)
4. **Backgrounds**: Sophisticated animated patterns (Background Paths, Animated Grid) that add atmosphere

## Components

### Background Paths
Animated SVG paths that create a flowing, dynamic background effect with burgundy colors.

### Animated Grid
Interactive grid component with hover effects that reveal burgundy color variations.

### Button
Custom button component with multiple variants:
- default (burgundy-700)
- secondary (wine-600)
- outline
- ghost
- link

## Responsive Design

All pages are fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Connaught Place Interior Architects. All rights reserved.
