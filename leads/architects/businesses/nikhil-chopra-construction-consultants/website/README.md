# Nikhil Chopra Construction Consultants Website

A modern, responsive website for Nikhil Chopra Construction Consultants built with Next.js 14, TypeScript, and Tailwind CSS.

## Design Theme

**Color Scheme: Antique Bronze**
- Primary: #665D1E (rich metallic brown-gold)
- Dark: #3D3711
- Light Accents: #B8A84F

**Typography:**
- Headings: Bodoni Moda (serif)
- Body: Open Sans (sans-serif)

## Features

### Advanced UI Components
- **Vortex Effect**: Dynamic particle-based background on hero section
- **Canvas Reveal Effect**: Interactive hover animations on service cards
- **Animated Grid Pattern**: Subtle animated background patterns

### Pages
1. **Home**: Hero with Vortex, stats, services with Canvas Reveal, featured projects
2. **About**: Company story, credentials, vision & mission, approach
3. **Services**: Sustainable Architecture, Hospitality Design, Landscape Architecture
4. **Portfolio**: Filterable project gallery with 116+ projects
5. **Contact**: Contact form, location details, business hours

### Technical Features
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS with custom Antique Bronze theme
- Framer Motion for smooth animations
- Three.js & React Three Fiber for 3D effects
- Static export ready (`output: 'export'`)
- Fully responsive design
- SEO optimized

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

Generate static export:
```bash
npm run build
```

The static files will be in the `out/` directory.

## Project Structure

```
website/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout with Navbar & Footer
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # About page
│   ├── services/page.tsx  # Services page
│   ├── portfolio/page.tsx # Portfolio page
│   ├── contact/page.tsx   # Contact page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navbar.tsx        # Navigation component
│   ├── Footer.tsx        # Footer component
│   └── ui/               # UI components
│       ├── canvas-reveal-effect.tsx
│       ├── vortex.tsx
│       └── animated-grid-pattern.tsx
├── lib/
│   └── utils.ts          # Utility functions
├── public/               # Static assets
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── package.json          # Dependencies
```

## Business Information

- **Name**: Nikhil Chopra Construction Consultants
- **Location**: Noida Sector 18, Delhi NCR
- **Phone**: +91-11-44784319, +91-98234-16519
- **Email**: info@nikhilchopracon.com
- **Experience**: 13 years
- **Team**: 9 professionals
- **Projects**: 116+ completed

### Services Offered
1. Sustainable Architecture
2. Hospitality Design
3. Landscape Architecture

## Customization

### Color Theme
Edit `tailwind.config.ts` to modify the bronze color palette.

### Typography
Fonts are loaded via Google Fonts in `app/globals.css`.

### Content
Update business information in:
- `components/Footer.tsx`
- Individual page files in `app/`

## License

Copyright © 2025 Nikhil Chopra Construction Consultants. All rights reserved.
