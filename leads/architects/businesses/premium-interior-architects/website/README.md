# Premium Interior Architects - Modern Next.js Website

A stunning, modern website for Premium Interior Architects built with Next.js 14, featuring unique Bistre color theme and advanced UI components.

## Features

### Design System
- **Color Scheme**: Bistre (rich yellowish-brown)
  - Primary: `#3D2B1F`
  - Dark: `#231912`
  - Light: `#6B5344`
  - Accent: `#8B6F47`
- **Typography**:
  - Headings: "Sorts Mill Goudy" (serif)
  - Body: "IBM Plex Sans" (sans-serif)
- **Grain Texture**: Subtle noise overlay for tactile feel

### Advanced UI Components

1. **Canvas Reveal Effect**
   - Interactive hover animations on service cards
   - WebGL-powered dot matrix effects
   - Bistre-themed color gradients

2. **Vortex Background**
   - Mesmerizing particle system on hero section
   - Custom hue settings matching brand colors
   - Smooth animations using simplex noise

3. **Animated Tooltips**
   - Team member showcase with interactive tooltips
   - Spring-based physics animations
   - Custom bistre-themed styling

### Pages

1. **Home** (`/`)
   - Vortex hero section with compelling CTA
   - Canvas reveal effect service cards
   - Statistics showcase
   - Team member tooltips
   - CTA section with pattern background

2. **About** (`/about`)
   - Company story and philosophy
   - Core values with icons
   - Credentials and achievements
   - Image-rich storytelling

3. **Services** (`/services`)
   - Detailed service offerings (Landscape & Residential)
   - Process workflow visualization
   - "Why Choose Us" section
   - Deliverables checklist

4. **Portfolio** (`/portfolio`)
   - Filterable project showcase
   - Category filtering (All, Residential, Landscape)
   - Project details with location and year
   - Hover effects and animations
   - Portfolio statistics

5. **Contact** (`/contact`)
   - Functional contact form
   - Contact information cards
   - Business hours
   - FAQ section
   - Map integration placeholder

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, @react-three/fiber
- **Effects**: Simplex Noise
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Build for Production

Generate static export:
```bash
npm run build
```

The static files will be in the `out` directory.

## Project Structure

```
website/
├── app/
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── portfolio/page.tsx
│   ├── contact/page.tsx
│   ├── page.tsx (home)
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── canvas-reveal-effect.tsx
│   │   ├── vortex.tsx
│   │   └── animated-tooltip.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/
│   └── utils.ts
├── public/
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Business Information

- **Name**: Premium Interior Architects
- **Location**: Karol Bagh, Delhi NCR
- **Founded**: 2016 (9 years experience)
- **Team Size**: 13 professionals
- **Projects Completed**: 29+
- **Specialties**: Landscape Architecture, Residential Design
- **Phone**: +91-11-27151716
- **Email**: contact@premiuminterior@outlook.com
- **Philosophy**: Timeless architecture rooted in contextual sensitivity

## Design Philosophy

The website embodies Premium Interior Architects' commitment to:
- **Contextual Sensitivity**: Design that respects site and culture
- **Timeless Quality**: Beyond trends, focused on enduring value
- **Client Partnership**: Collaborative approach to realize visions
- **Artistic Expression**: Bold, intentional, deeply human interfaces

## Performance Features

- Static site generation for fast loading
- Optimized images with Next.js Image component
- Lazy loading animations
- Responsive design for all devices
- Smooth transitions and micro-interactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Premium Interior Architects. All rights reserved.
