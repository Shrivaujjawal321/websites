# Premium Construction Consultants Website

A modern, sophisticated Next.js 14 website for Premium Construction Consultants - an architectural firm based in Hauz Khas, Delhi NCR with 21 years of experience.

## Design Theme

**Indanthrone Blue** - A sophisticated deep blue-gray color scheme that conveys professionalism and trust:
- Primary: `#234F78` (Indanthrone)
- Dark: `#152F49` (Indanthrone Dark)
- Light: `#5A8AB5` (Indanthrone Light Accents)

## Typography

- **Headings**: Spectral (serif) - Elegant and authoritative
- **Body**: Assistant (sans-serif) - Clean and highly readable

## Features

### Advanced UI Components
1. **Canvas Reveal Effect** - Interactive 3D WebGL effect on service cards
2. **Background Paths** - Animated SVG paths on hero section
3. **Pulse Beams** - Dynamic gradient animations for call-to-action sections

### Pages
- **Home** - Hero with animated background, services showcase, stats, testimonials
- **About** - Company story, values, credentials, team information
- **Services** - Detailed service offerings with process overview
- **Portfolio** - Filterable project gallery with categories
- **Contact** - Contact form, business information, map section

### Technical Stack
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Framer Motion for animations
- Three.js & React Three Fiber for 3D effects
- Lucide React for icons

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

The site will be exported as static files in the `out` directory.

## Project Structure

```
website/
├── app/
│   ├── about/
│   ├── services/
│   ├── portfolio/
│   ├── contact/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── canvas-reveal-effect.tsx
│   │   ├── background-paths.tsx
│   │   ├── pulse-beams.tsx
│   │   └── button.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/
│   └── utils.ts
└── public/
```

## Business Information

**Premium Construction Consultants**
- Location: Hauz Khas, Delhi NCR
- Experience: 21 years
- Team: 14 professionals
- Projects: 98+ completed
- Phone: +91-11-21045419
- Email: contact@premiumconstruc@yahoo.com

### Services Offered
- Interior Architecture
- Landscape Architecture
- Heritage Conservation
- Educational Spaces

## Design Philosophy

The website embodies the firm's tagline: **"Timeless architecture rooted in contextual sensitivity"**

Every design choice serves to:
- Convey professionalism and expertise
- Showcase sophisticated design taste
- Create an engaging, memorable user experience
- Maintain accessibility and usability
- Tell the brand story through intentional aesthetics

## Performance Optimizations

- Static site generation for optimal performance
- Image optimization with Next.js Image component
- Lazy loading of animations
- Reduced motion support for accessibility
- Optimized font loading with next/font

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive design
- Progressive enhancement approach

## License

Copyright 2025 Premium Construction Consultants. All rights reserved.
