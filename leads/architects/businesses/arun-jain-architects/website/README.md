# Arun Jain Architects - Next.js Website

A modern, professional website for Arun Jain Architects built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Next.js 14** with App Router and TypeScript
- **Crimson/Red Color Scheme** - Professional and bold design
- **Custom Typography** - Playfair Display (headings) + Source Sans Pro (body)
- **Advanced UI Components**:
  - Canvas Reveal Effect (Three.js based)
  - Pulse Beams (animated SVG beams)
  - Custom Button components
- **Responsive Design** - Mobile-first approach
- **Smooth Animations** - Framer Motion powered
- **Static Export** - Optimized for deployment

## Color Palette

- **Primary**: #DC143C (Crimson)
- **Secondary**: #8B0000 (Dark Red)
- **Accent**: #B22222 (Firebrick)
- **Background**: #0a0a0a (Almost Black)
- **Foreground**: #fafafa (Off-white)

## Pages

1. **Home** - Hero with Pulse Beams, Services, Stats, Featured Projects, CTA
2. **About** - Company story, credentials, values
3. **Services** - Landscape Architecture, Sustainable Architecture, Urban Planning
4. **Portfolio** - Filterable project gallery
5. **Contact** - Contact form and information

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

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

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Project Structure

```
arun-jain-architects/
├── app/
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── portfolio/page.tsx
│   ├── services/page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── canvas-reveal-effect.tsx
│   │   └── pulse-beams.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── images/
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Key Technologies

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **Three.js** - 3D graphics for Canvas Reveal
- **@react-three/fiber** - React renderer for Three.js
- **Lucide React** - Icon library

## Design System

### Typography

- **Display Font**: Playfair Display (serif)
- **Body Font**: Source Sans Pro (sans-serif)

### Components

- Custom Button with multiple variants
- Animated navigation with mobile menu
- Footer with social links and contact info
- Hero sections with animated backgrounds
- Project cards with hover effects
- Service cards with icons
- Stats counters
- Contact forms

## Deployment

The site is configured for static export:

```bash
npm run build
```

The output will be in the `/out` directory, ready for deployment to any static hosting service.

## Business Information

- **Name**: Arun Jain Architects
- **Location**: Okhla, Delhi NCR
- **Phone**: +91-11-51888705
- **Email**: info@arunjainarchite.com
- **Experience**: 20 years
- **Projects**: 64+ completed
- **Team**: 13 professionals

## License

© 2025 Arun Jain Architects. All rights reserved.
