# Gaurav Menon Building Designers - Next.js Website

A modern, high-performance website built with Next.js 14, featuring stunning UI components and animations.

## Design Specifications

### Color Scheme
- **Primary**: #eb9605 (Honey)
- **Caramel**: #c68e17
- **Dark**: #2c2416

### Typography
- **Headings**: Vollkorn (serif)
- **Body**: Cabin (sans-serif)

### Featured UI Components
1. **Canvas Reveal Effect** - Interactive hero section with Three.js shader animations
2. **Animated Grid Pattern** - Dynamic SVG grid with animated squares
3. **Dotted Surface** - 3D particle wave effect using Three.js

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Icons**: Lucide React
- **Theme**: Next Themes

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and theme
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Homepage (Canvas Reveal)
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services (Animated Grid)
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio (Dotted Surface)
│   └── contact/
│       └── page.tsx        # Contact page with form
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   ├── theme-provider.tsx  # Theme context provider
│   └── ui/
│       ├── canvas-reveal-effect.tsx
│       ├── animated-grid-pattern.tsx
│       └── dotted-surface.tsx
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Pages

1. **Homepage** (`/`)
   - Canvas Reveal hero section
   - Services overview
   - Why choose us
   - Testimonials
   - CTA section

2. **About** (`/about`)
   - Company story
   - Design philosophy
   - Mission & vision
   - Milestones
   - Credentials

3. **Services** (`/services`)
   - Animated Grid Pattern background
   - Hospitality Design
   - Urban Planning
   - Landscape Architecture
   - Process & approach

4. **Portfolio** (`/portfolio`)
   - Dotted Surface background
   - Project showcase with filters
   - Statistics
   - Project categories

5. **Contact** (`/contact`)
   - Contact information
   - Contact form
   - FAQ section
   - Social media links

## Installation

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

## Development

The development server runs on `http://localhost:3000`

## Build

This project is configured with `output: 'export'` for static site generation. The build output will be in the `/out` directory.

```bash
npm run build
```

## Key Features

- Fully responsive design
- Modern UI with custom animations
- Three.js-powered visual effects
- Type-safe with TypeScript
- Optimized for performance
- SEO-friendly meta tags
- Accessible navigation
- Contact form with validation
- Project filtering system
- Social media integration

## Business Information

- **Company**: Gaurav Menon Building Designers
- **Location**: Saket, Delhi NCR
- **Experience**: 20+ years
- **Projects**: 103+ completed
- **Specialties**: Hospitality Design, Urban Planning, Landscape Architecture
- **COA Registration**: CA/12113/2001
- **Certifications**: IGBC, IIID Member

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private - All rights reserved by Gaurav Menon Building Designers
