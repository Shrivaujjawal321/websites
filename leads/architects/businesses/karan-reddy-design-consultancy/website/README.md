# Karan Reddy Design Consultancy - Next.js 14 Website

A modern, production-ready website built with Next.js 14, featuring stunning UI components and a sophisticated design system.

## Design Philosophy

This website follows a bold, art-driven design approach with:
- **Custom Color Scheme**: ASH/PEWTER palette (#b2beb5 primary, #595959 pewter, #1e1e1e dark)
- **Typography**: Chivo for headings, Catamaran for body text
- **Advanced Components**:
  - Vortex (Hero section with animated particle effects)
  - Canvas Reveal Effect (Services with interactive 3D reveals)
  - Background Paths (About page with animated SVG paths)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **UI Components**: Radix UI, Custom UI library

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with navigation
│   ├── page.tsx            # Home page (Vortex hero)
│   ├── about/page.tsx      # About page (Background Paths)
│   ├── services/page.tsx   # Services (Canvas Reveal)
│   ├── portfolio/page.tsx  # Portfolio showcase
│   └── contact/page.tsx    # Contact form
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/                 # UI component library
│       ├── vortex.tsx
│       ├── canvas-reveal-effect.tsx
│       ├── background-paths.tsx
│       └── button.tsx
├── lib/
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## Business Information

**Karan Reddy Design Consultancy**
- Location: Punjabi Bagh, Delhi NCR, India
- Experience: 16 years
- Team Size: 4 professionals
- Projects Completed: 119+
- Specializations:
  - Healthcare Architecture
  - Urban Planning
  - Landscape Architecture
  - Interior Architecture

**Contact:**
- Phone: +91-11-31129173, +91-9828359556
- Email: contact@karanreddydesig@gmail.com
- Hours: Mon-Fri 10AM-6PM, Sat 10AM-2PM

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

This creates a static export in the `out/` directory, ready for deployment.

## Key Features

### Home Page
- Stunning Vortex hero with animated particles
- Statistics section highlighting achievements
- Featured projects showcase
- Call-to-action sections

### About Page
- Animated Background Paths effect
- Company story and credentials
- Core values presentation
- Team information

### Services Page
- Interactive Canvas Reveal cards
- Comprehensive service descriptions
- Detailed feature lists
- Project-specific deliverables

### Portfolio Page
- Filterable project gallery
- Category-based navigation
- Project highlights and statistics
- Detailed project cards

### Contact Page
- Complete contact information
- Interactive contact form
- Office location details
- Multiple contact methods

## Design Specifications

### Colors
- Primary (Ash): `#b2beb5`
- Secondary (Pewter): `#595959`
- Dark: `#1e1e1e`
- Extended palette with 50-900 shades

### Typography
- Headings: `font-family: 'Chivo'`
- Body: `font-family: 'Catamaran'`
- Loaded from Google Fonts

### Components
- **Vortex**: Dynamic particle system with simplex noise
- **Canvas Reveal**: WebGL-based dot matrix effect with Three.js
- **Background Paths**: Animated SVG path morphing
- **Button**: Radix UI-based with multiple variants

## Performance Optimizations

- Static site generation with `output: 'export'`
- Optimized animations with Framer Motion
- Lazy loading for components
- Responsive images (unoptimized for static export)
- CSS-based animations where possible

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance (WCAG AA)
- Reduced motion support in animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Karan Reddy Design Consultancy. All rights reserved.

## Notes

- This is a static site export configured for hosting on any static hosting platform
- Dependencies are NOT installed by default - run `npm install` before building
- The site uses modern ES6+ features and requires a current Node.js version
