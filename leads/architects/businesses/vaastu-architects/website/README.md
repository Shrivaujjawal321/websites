# Vaastu Architects - Modern Next.js Website

A stunning, modern website for Vaastu Architects built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. This website showcases 15 years of architectural excellence specializing in Hospitality Design and Healthcare Architecture.

## Features

### Design System
- **Color Scheme**: Falu Red theme (#801818 primary, #5A1010 dark, #A84040 light accents)
- **Typography**:
  - Headings: Crimson Text (serif)
  - Body: Open Sans (sans-serif)
- **UI Components**:
  - Background Boxes with interactive hover effects
  - Vortex particle animation for hero sections
  - Pulse Beams with animated gradients

### Pages
1. **Home** - Hero with Vortex effect, featured projects with Background Boxes, services preview
2. **About** - Company story, credentials, values
3. **Services** - Hospitality Design and Healthcare Architecture details
4. **Portfolio** - Project showcase with Pulse Beams hero, filterable categories
5. **Contact** - Contact form, business information, location map

### Technical Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom Falu Red color palette
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build**: Static export configuration for easy deployment

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This will generate a static site in the `out` directory ready for deployment.

## Project Structure

```
vaastu-architects/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── background-boxes.tsx
│   │   ├── vortex.tsx
│   │   └── pulse-beams.tsx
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

- **Company**: Vaastu Architects
- **Location**: Paschim Vihar, Delhi NCR
- **Phone**: +91-11-85918309
- **Email**: info@vaastuarchitect.com
- **Experience**: 15 years
- **Specializations**:
  - Hospitality Design
  - Healthcare Architecture
- **Team**: 6 professionals
- **Projects**: 27+ completed

## Design Features

### Custom UI Components

1. **Background Boxes** (Home - Featured Projects)
   - Interactive grid animation
   - Hover color effects
   - Falu Red color palette integration

2. **Vortex** (Home - Hero Section)
   - Particle-based animation
   - 3D noise generation
   - Dynamic canvas rendering

3. **Pulse Beams** (Portfolio - Hero Section)
   - Animated SVG gradients
   - Connection point animations
   - Custom Falu Red gradient colors

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Mobile navigation with animated menu

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation support
- Color contrast compliance (WCAG AA)

## Deployment

The site is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply run `npm run build` and deploy the `out` directory.

## License

Copyright © 2025 Vaastu Architects. All rights reserved.
