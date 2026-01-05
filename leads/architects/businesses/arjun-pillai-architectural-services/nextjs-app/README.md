# Arjun Pillai Architectural Services - Next.js Website

A modern, beautiful Next.js website for Arjun Pillai Architectural Services featuring innovative UI components and a unique design aesthetic.

## Design Features

### Color Scheme
- **Primary**: Deep Indigo (`#4f46e5` to `#312e81`)
- **Accent**: Turquoise/Cyan (`#14b8a6`)
- **Background**: Slate grays with gradient overlays

### Typography
- **Headings**: Crimson Pro (elegant serif font)
- **Body**: Outfit (modern geometric sans-serif)

### UI Components
1. **Background Paths** - Animated SVG path effects on hero section
2. **Vortex** - Particle animation system for services section
3. **Animated Grid Pattern** - Subtle grid animations for portfolio

## Tech Stack

- **Framework**: Next.js 14 (Static Export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js + React Three Fiber
- **Icons**: Lucide React

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (static export)
npm run build

# Preview production build
npm run start
```

## Project Structure

```
arjun-pillai-architectural-services/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── about/page.tsx      # About page
│   ├── services/page.tsx   # Services page
│   ├── portfolio/page.tsx  # Portfolio page
│   └── contact/page.tsx    # Contact page
├── components/
│   ├── Navigation.tsx      # Main navigation
│   ├── Footer.tsx          # Site footer
│   └── ui/                 # Reusable UI components
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   └── images/             # Static images
└── next.config.js          # Next.js configuration
```

## Pages

### Home (`/`)
- Hero section with Background Paths animation
- Statistics showcase
- Services overview with Vortex effect
- Featured projects with Animated Grid Pattern
- Call-to-action section

### About (`/about`)
- Company story and mission
- Core values
- Team credentials
- Professional achievements

### Services (`/services`)
- Healthcare Architecture
- Urban Planning
- Educational Spaces
- Sustainable Architecture
- Process workflow
- Service deliverables

### Portfolio (`/portfolio`)
- Project showcase grid
- Project details with categories
- Performance statistics
- Client testimonials

### Contact (`/contact`)
- Contact form
- Office location and hours
- Multiple contact methods
- Quick inquiry system

## Business Information

- **Name**: Arjun Pillai Architectural Services
- **Location**: Janakpuri, Delhi NCR, India
- **Phone**: +91-11-32637867 / +91-8820454851
- **Email**: info@arjunpillaiarch.com
- **Experience**: 9 years
- **Projects**: 92+ completed
- **Team**: 3 members

## Services Offered

1. Healthcare Architecture
2. Urban Planning
3. Educational Spaces
4. Sustainable Architecture

## Features

- Fully responsive design
- Static site generation for optimal performance
- Modern UI with purposeful animations
- Accessible design (WCAG compliant)
- SEO optimized
- Fast page loads
- Smooth transitions and interactions

## Build Configuration

The site is configured for static export using Next.js `output: 'export'` mode, making it suitable for:
- Static hosting services (Netlify, Vercel, GitHub Pages)
- CDN deployment
- Traditional web servers

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Arjun Pillai Architectural Services. All rights reserved.
