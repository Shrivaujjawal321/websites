# Vasant Kunj Architects - Modern Next.js Website

A stunning, modern website built with Next.js 14, featuring premium UI components and a unique coffee-inspired design theme.

## Design Features

### Color Scheme
- **Primary**: Rich Dark Brown (#6F4E37)
- **Dark**: Deep Coffee (#4A3424)
- **Light Accents**: Coffee Cream (#9B7A5D)
- **Complete palette**: Coffee tones from light to dark

### Typography
- **Headings**: Bodoni Moda (elegant serif)
- **Body Text**: Work Sans (clean sans-serif)

### Premium UI Components
1. **Vortex Effect** - Dynamic particle animation in hero section
2. **Canvas Reveal Effect** - Interactive service cards with WebGL animation
3. **Animated Grid Pattern** - Sophisticated background patterns

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Noise**: Simplex Noise
- **Icons**: Lucide React

## Project Structure

```
vasant-kunj-architects/website/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── contact/
│   │   └── page.tsx          # Contact page
│   ├── portfolio/
│   │   └── page.tsx          # Portfolio page
│   ├── services/
│   │   └── page.tsx          # Services page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── ui/
│   │   ├── animated-grid-pattern.tsx
│   │   ├── canvas-reveal-effect.tsx
│   │   └── vortex.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts              # Utility functions
├── public/
│   └── images/               # Project images
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Pages

### Home Page (/)
- Hero section with Vortex particle effect
- Interactive service cards with Canvas Reveal
- Stats section
- Featured projects gallery
- Animated grid pattern background
- Call-to-action section

### About Page (/about)
- Company story and mission
- Credentials showcase
- Team statistics
- Core values presentation
- Animated grid backgrounds

### Services Page (/services)
- Detailed service descriptions
  - Educational Spaces
  - Urban Planning
  - Residential Design
- Process workflow
- Why choose us section

### Portfolio Page (/portfolio)
- Project filtering system
- Project showcase grid
- Hover effects with project details
- Statistics section

### Contact Page (/contact)
- Contact information
- Interactive contact form
- Office hours
- Map placeholder

## Business Information

- **Name**: Vasant Kunj Architects
- **Location**: Defence Colony, Delhi NCR, India
- **Phone**: +91-11-96968909, +91-9980179834
- **Email**: contact@vasantkunjarchi@hotmail.com
- **Experience**: 22 Years
- **Projects**: 43+ Completed
- **Team**: 7 Professional Members

## Services Offered

1. Educational Spaces Design
2. Urban Planning
3. Residential Design

## Installation & Setup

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

4. Start production server:
```bash
npm start
```

## Static Export

The project is configured for static export with `output: 'export'` in `next.config.js`.

To generate static files:
```bash
npm run build
```

Static files will be in the `out/` directory.

## Key Features

- **Responsive Design**: Fully responsive across all devices
- **Modern Animations**: Smooth Framer Motion animations
- **Premium UI**: Three advanced UI components
- **SEO Optimized**: Proper metadata and semantic HTML
- **Accessible**: WCAG compliant color contrast
- **Performance**: Optimized images and code splitting
- **Type Safe**: Full TypeScript implementation

## Design Philosophy

Following the UI aesthetics guidelines:
- **Bold & Intentional**: Every design choice serves the brand narrative
- **Character-Rich Typography**: Bodoni Moda + Work Sans combination
- **Opinionated Color Palette**: Coffee-inspired warm tones
- **Purposeful Motion**: Framer Motion for storytelling animations
- **Spatial Design**: Layered backgrounds with grain texture
- **Distinctive Identity**: Unique visual language

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Vasant Kunj Architects. All rights reserved.
