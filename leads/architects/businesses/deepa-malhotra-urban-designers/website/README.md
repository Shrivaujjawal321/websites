# Deepa Malhotra Urban Designers

A modern, production-ready Next.js 14 website for Deepa Malhotra Urban Designers, an architectural firm based in Karol Bagh, Delhi NCR.

## Design Philosophy

This website follows a bold, intentional design approach with:

- **Color Scheme**: Midnight Blue (#1e3a5f) and Steel (#6b7d8c) for a sophisticated, professional aesthetic
- **Typography**:
  - Outfit for headings (strong, modern presence)
  - Source Sans 3 for body text (clean, readable)
- **UI Components**: Premium animated components for an engaging user experience

## Features

- **Canvas Reveal Effect**: Dynamic hero section with animated dot matrix effect
- **Vortex Background**: Immersive particle animation on the about page
- **Animated Tooltips**: Interactive team member showcase on services page
- **Responsive Design**: Mobile-first approach with seamless tablet and desktop experiences
- **Static Export**: Optimized for hosting on any static web server

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js with @react-three/fiber
- **Icons**: Lucide React

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and navigation
│   ├── page.tsx            # Home page with Canvas Reveal
│   ├── about/
│   │   └── page.tsx        # About page with Vortex effect
│   ├── services/
│   │   └── page.tsx        # Services with Animated Tooltip
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio with filterable projects
│   ├── contact/
│   │   └── page.tsx        # Contact form and information
│   └── globals.css         # Global styles
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/
│       ├── canvas-reveal-effect.tsx
│       ├── vortex.tsx
│       └── animated-tooltip.tsx
├── lib/
│   └── utils.ts            # Utility functions (cn)
└── public/                 # Static assets
```

## Business Information

- **Company**: Deepa Malhotra Urban Designers
- **Location**: Karol Bagh, Delhi NCR, India
- **Experience**: 10 Years
- **Team Size**: 4 Professionals
- **Projects**: 61+ Completed
- **Satisfaction**: 95% Client Satisfaction

### Services

1. **Commercial Spaces** - Office buildings, retail spaces, mixed-use developments
2. **Residential Design** - Homes, apartments, villas, renovations
3. **Hospitality Design** - Hotels, restaurants, event venues
4. **Landscape Architecture** - Site planning, gardens, urban landscaping

### Contact

- **Phone**: +91-11-54171556, +91-9987911941
- **Email**: info@deepamalhotraur.com
- **Hours**: Mon-Fri: 10AM - 6PM, Sat: 10AM - 2PM

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
```

This generates a static export in the `out/` directory.

### Dependencies

**Core:**
- next: 14.2.3
- react: 18.2.0
- react-dom: 18.2.0

**UI & Animation:**
- framer-motion: 11.0.8
- three: 0.163.0
- @react-three/fiber: 8.16.1
- simplex-noise: 4.0.1
- lucide-react: 0.363.0

**Styling:**
- tailwindcss: 3.4.1
- clsx: 2.1.0
- tailwind-merge: 2.2.2

**Development:**
- typescript: 5.4.3
- @types/react: 18.2.69
- @types/node: 20.11.30
- eslint: 8.57.0

## Design Highlights

### Home Page
- Canvas Reveal Effect hero section with midnight blue color scheme
- Interactive service cards with hover effects
- Featured projects showcase
- Statistics section
- Call-to-action section

### About Page
- Vortex particle animation background
- Company story and credentials
- Core values presentation
- Mission statement
- Why choose us section

### Services Page
- Animated Tooltip team member showcase
- Detailed service descriptions
- Process workflow visualization
- Individual service deliverables

### Portfolio Page
- Filterable project grid
- Category-based navigation
- Project details with location and year
- Statistics overview

### Contact Page
- Comprehensive contact form
- Multiple contact methods
- Office information
- Map placeholder
- Quick call-to-action

## Color Palette

- **Midnight Blue**: Primary brand color (#1e3a5f)
- **Steel**: Accent color (#6b7d8c)
- **Variations**: 50-900 shades for both colors

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Deepa Malhotra Urban Designers. All rights reserved.
