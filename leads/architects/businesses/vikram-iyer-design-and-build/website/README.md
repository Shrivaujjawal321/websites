# Vikram Iyer Design & Build - Next.js Website

A modern, bold Next.js 14 website for Vikram Iyer Design & Build, featuring cutting-edge UI components and animations.

## Design Features

- **Primary Color**: AUREOLIN (#FDEE00) - Bold golden yellow
- **Typography**:
  - Headings: Prata (serif)
  - Body: Mulish (sans-serif)
- **UI Components**:
  - Canvas Reveal Effect (interactive hover effects)
  - Background Paths (animated SVG backgrounds)
  - Animated Tooltip (team member profiles)
- **Design Philosophy**: Bold, art-driven design with strong visual identity

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js + React Three Fiber
- **Build**: Static Site Generation (SSG)

## Project Structure

```
website/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Home page
│   ├── about/page.tsx       # About page
│   ├── services/page.tsx    # Services page
│   ├── portfolio/page.tsx   # Portfolio page
│   ├── contact/page.tsx     # Contact page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/                 # Reusable UI components
│       ├── canvas-reveal-effect.tsx
│       ├── background-paths.tsx
│       ├── animated-tooltip.tsx
│       └── button.tsx
├── lib/                    # Utility functions
│   └── utils.ts           # cn() utility for Tailwind
├── assets/                # Static assets (images)
└── public/                # Public static files

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
```

This generates a static site in the `out` directory due to `output: 'export'` configuration.

## Pages

- **Home** (`/`): Hero with Background Paths, services with Canvas Reveal, featured projects
- **About** (`/about`): Company story, values, team with Animated Tooltip
- **Services** (`/services`): Service offerings, process, deliverables
- **Portfolio** (`/portfolio`): Project gallery with filtering
- **Contact** (`/contact`): Contact form and business information

## Business Information

- **Company**: Vikram Iyer Design & Build
- **Established**: 2004 (21 years experience)
- **Location**: Civil Lines, Delhi NCR
- **Projects**: 119+ completed
- **Team**: 7 professionals
- **Specialties**: Heritage Conservation, Landscape Architecture, Educational Spaces

## Key Features

1. **Bold Visual Identity**: AUREOLIN yellow primary color with black/white contrast
2. **Modern Animations**: Smooth transitions and interactive effects
3. **Responsive Design**: Mobile-first approach
4. **Performance**: Static generation for fast loading
5. **Accessibility**: WCAG-compliant color contrasts
6. **SEO-Ready**: Proper meta tags and semantic HTML

## Contact

- **Phone**: +91-11-48193073, +91-7047926323
- **Email**: contact@vikramiyerdesig@rediffmail.com
- **Location**: Civil Lines, Delhi NCR, India

## License

© 2025 Vikram Iyer Design & Build. All rights reserved.
