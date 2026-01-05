# Vaastu Associates - Modern Architecture Website

A modern, high-performance website built with Next.js 14, TypeScript, and Tailwind CSS featuring stunning UI animations and effects.

## Features

- **Next.js 14** with App Router for optimal performance
- **TypeScript** for type-safe development
- **Tailwind CSS** with custom Jungle Green color theme (#29AB87)
- **Framer Motion** for smooth animations
- **Three.js & React Three Fiber** for 3D graphics
- **Custom UI Components**:
  - Canvas Reveal Effect (Services page)
  - Background Paths (Hero section)
  - Animated Tooltip (Team members)
- **Responsive Design** - Mobile-first approach
- **Custom Typography** - Libre Baskerville (headings) & Rubik (body)
- **Static Export Ready** - Optimized for deployment

## Design Theme

**Color Scheme: Jungle Green**
- Primary: #29AB87 (Jungle Green)
- Dark: #1D7A60
- Light Accents: #5FCFAC

**Typography**
- Headings: Libre Baskerville (serif)
- Body: Rubik (sans-serif)

## Project Structure

```
vaastu-associates/website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page with Background Paths
│   ├── about/page.tsx      # About page
│   ├── services/page.tsx   # Services with Canvas Reveal
│   ├── portfolio/page.tsx  # Portfolio showcase
│   ├── contact/page.tsx    # Contact with Animated Tooltip
│   └── globals.css         # Global styles
├── components/
│   ├── ui/
│   │   ├── button.tsx              # Button component
│   │   ├── canvas-reveal-effect.tsx # 3D Canvas effect
│   │   ├── background-paths.tsx     # Animated SVG paths
│   │   └── animated-tooltip.tsx     # Team tooltip
│   ├── navbar.tsx          # Navigation component
│   └── footer.tsx          # Footer component
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── package.json
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install Dependencies**

```bash
npm install
```

2. **Run Development Server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for Production**

```bash
npm run build
```

This creates an optimized static export in the `out/` directory.

4. **Preview Production Build**

```bash
npm start
```

## Pages

### Home (/)
- Hero section with animated Background Paths
- Stats showcase (68+ projects, 12 years, 4 team members)
- About preview with imagery
- Services overview
- Call-to-action section

### About (/about)
- Company story and mission
- Credentials showcase
- Core values with icons
- Team information

### Services (/services)
- Canvas Reveal Effect cards on hover
- Three service areas:
  - Hospitality Design
  - Interior Architecture
  - Healthcare Architecture
- Detailed service descriptions
- Feature lists

### Portfolio (/portfolio)
- Project grid with 6 featured projects
- Hover effects on project cards
- Project details (category, location, year)
- Track record statistics
- CTA section

### Contact (/contact)
- Animated Tooltip team showcase
- Contact information with icons
- Contact form with validation
- Office location details
- Business hours

## Custom UI Components

### Canvas Reveal Effect
3D shader-based reveal animation using Three.js and React Three Fiber. Displays on hover over service cards.

### Background Paths
Animated SVG paths that create a dynamic background effect. Used in the hero section with Jungle Green color theme.

### Animated Tooltip
Interactive team member avatars with animated tooltips showing names and roles.

## Business Information

**Company:** Vaastu Associates
**Location:** Pitampura, Delhi NCR, India
**Phone:** +91-11-54346133, +91-9856752863
**Email:** info@vaastuassociate.com
**Experience:** 12 years
**Projects:** 68+ completed
**Team:** 4 professionals

**Services:**
- Hospitality Design
- Interior Architecture
- Healthcare Architecture

## Deployment

The site is configured for static export. To deploy:

1. Build the project:
```bash
npm run build
```

2. The `out/` directory contains the static files ready for deployment to:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting service

## Technologies Used

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **3D Graphics:** Three.js, @react-three/fiber
- **Icons:** Lucide React
- **UI Components:** Radix UI (Button)
- **Utilities:** clsx, tailwind-merge, class-variance-authority

## Performance Optimizations

- Static site generation (SSG)
- Image optimization with Next.js Image
- Code splitting and lazy loading
- Optimized animations with CSS transforms
- Reduced motion support for accessibility

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2025 Vaastu Associates. All rights reserved.

## Contact

For technical support or inquiries about this website:
Email: info@vaastuassociate.com
Phone: +91-11-54346133
