# Sunita Verma Design & Build - Modern Architect Website

A stunning Next.js 14 website for Sunita Verma Design & Build, an architectural firm based in Vasant Kunj, Delhi NCR.

## Features

- **Modern Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom Jasper color scheme
- **Framer Motion** for smooth animations
- **Three.js** for 3D effects
- **Responsive Design** that works on all devices
- **Static Export** ready for deployment

## Unique Design Elements

### Color Scheme: Jasper
- Primary: #D73B3E (bold reddish-brown)
- Dark: #A82C2F
- Light Accents: #E56B6D

### Typography
- **Headings**: Arvo (serif)
- **Body**: Lato (sans-serif)

### Premium UI Components

1. **Canvas Reveal Effect** - Interactive hover effect with WebGL shaders
2. **Background Paths** - Animated SVG paths for dynamic backgrounds
3. **Animated Tooltip** - Smooth tooltip animations for team members

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx             # Home page
│   ├── about/page.tsx       # About page
│   ├── services/page.tsx    # Services page
│   ├── portfolio/page.tsx   # Portfolio page
│   └── contact/page.tsx     # Contact page
├── components/
│   ├── Navbar.tsx           # Navigation component
│   ├── Footer.tsx           # Footer component
│   └── ui/
│       ├── canvas-reveal-effect.tsx
│       ├── background-paths.tsx
│       ├── animated-tooltip.tsx
│       └── button.tsx
├── lib/
│   └── utils.ts             # Utility functions
└── public/                  # Static assets

```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This creates a static export in the `out/` folder ready for deployment.

## Business Information

- **Company**: Sunita Verma Design & Build
- **Location**: Vasant Kunj, Delhi NCR
- **Experience**: 13 Years
- **Team**: 11 Professionals
- **Projects**: 66+ Completed
- **Phone**: +91-11-72504667
- **Email**: contact@sunitavermadesi@yahoo.com

## Services

1. Educational Spaces
2. Landscape Architecture
3. Hospitality Design
4. Urban Planning

## Pages

- **Home**: Hero section with Background Paths, services with Canvas Reveal, stats, featured projects, team with Animated Tooltips
- **About**: Company story, values, credentials, timeline
- **Services**: Detailed service descriptions with features and process
- **Portfolio**: Filterable project gallery with 66+ projects
- **Contact**: Contact form, business information, FAQ

## Technologies Used

- Next.js 14.1.0
- React 18.2.0
- TypeScript 5.3.3
- Tailwind CSS 3.4.1
- Framer Motion 11.0.3
- Three.js 0.161.0
- @react-three/fiber 8.15.16
- Lucide React (icons)
- Radix UI components

## Design Philosophy

This website embodies the human-centric design philosophy of Sunita Verma Design & Build:

- **Bold & Distinctive**: The Jasper color scheme sets it apart from generic architect websites
- **Purposeful Animations**: Every motion serves to enhance storytelling and user engagement
- **Accessible**: WCAG AA compliant color contrasts and semantic HTML
- **Performance**: Optimized for fast loading and smooth interactions

## Deployment

The website is configured for static export. Deploy the `out/` folder to any static hosting service:

- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any web server

## License

© 2025 Sunita Verma Design & Build. All rights reserved.
