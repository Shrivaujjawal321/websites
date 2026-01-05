# Neha Bhatia Design Consultancy - Next.js Website

A modern, production-ready Next.js 14 website for Neha Bhatia Design Consultancy, an architecture and interior design firm based in Civil Lines, Delhi NCR.

## Design Philosophy

This website follows a bold, intentional design approach with:

- **Custom Typography**: Vidaloka for headings (serif, elegant) and Rubik for body text (sans-serif, modern)
- **Color Scheme**: Plum/Berry palette (#8e4585 primary, #915c83 berry, #f8f0f6 light)
- **Advanced UI Components**: Canvas Reveal Effect, Background Paths, and Animated Tooltips
- **Accessibility**: WCAG AA compliant color contrast and semantic HTML

## Features

### Pages
- **Home**: Hero with Canvas Reveal Effect, services overview, featured projects, stats, and CTA
- **About**: Background Paths hero, company story, credentials, and values
- **Services**: Comprehensive service listings with detailed features
- **Portfolio**: Project showcase with 8 featured projects
- **Contact**: Contact form, team section with Animated Tooltips, and location information

### Components
- **Canvas Reveal Effect**: Interactive WebGL animation on hero section
- **Background Paths**: Animated SVG paths creating dynamic backgrounds
- **Animated Tooltip**: Interactive team member cards with spring animations
- **Responsive Navigation**: Mobile-friendly navbar with smooth transitions
- **Footer**: Comprehensive footer with contact info and social links

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js + React Three Fiber
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm start
```

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Home page
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/
│       ├── button.tsx                 # Button component
│       ├── canvas-reveal-effect.tsx   # Canvas Reveal Effect
│       ├── background-paths.tsx       # Background Paths
│       └── animated-tooltip.tsx       # Animated Tooltip
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── next.config.js         # Next.js config (output: export)
├── tailwind.config.ts     # Tailwind config with custom colors
├── tsconfig.json          # TypeScript config
└── package.json           # Dependencies
```

## Business Information

- **Company**: Neha Bhatia Design Consultancy
- **Location**: Civil Lines, Delhi NCR, India
- **Phone**: +91-11-36014899, +91-7032234742
- **Email**: contact@nehabhatiadesig@outlook.com
- **Experience**: 13 years (since 2012)
- **Team**: 4 professional members
- **Projects**: 85+ completed projects

### Services
1. Healthcare Architecture
2. Commercial Spaces
3. Interior Architecture
4. Heritage Conservation

## Build Configuration

The project is configured for static export:
- `output: 'export'` in next.config.js
- Unoptimized images for static hosting
- No server-side features

## Deployment

This is a static site that can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

After running `npm run build`, the static files will be in the `out/` directory.

## Notes

- All dependencies are included in package.json
- No installation or build commands have been run
- Ready for deployment after running `npm install` and `npm run build`
- Images use Unsplash CDN for demonstration purposes
- Form submission needs backend integration for production use

## License

© 2025 Neha Bhatia Design Consultancy. All rights reserved.
