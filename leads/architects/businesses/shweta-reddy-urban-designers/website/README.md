# Shweta Reddy Urban Designers - Modern Next.js Website

A modern, premium website built with Next.js 14, featuring advanced UI components and a unique Copper Red color scheme.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for smooth animations
- **Advanced UI Components**:
  - Canvas Reveal Effect (Three.js powered)
  - Vortex background effect
  - Pulse Beams animation
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Static Export** ready (`output: 'export'`)

## Design Theme

- **Color Scheme**: Copper Red
  - Primary: `#CB6D51`
  - Dark: `#9A4E38`
  - Light: `#E09B84`
- **Typography**:
  - Headings: Rokkitt (serif)
  - Body: Muli (sans-serif)

## Pages

1. **Home** - Hero with Vortex effect, stats, services with Canvas Reveal, featured projects
2. **About** - Company story, values, philosophy, team
3. **Services** - Detailed service descriptions with images and features
4. **Portfolio** - Filterable project gallery with 9 projects
5. **Contact** - Contact form with Pulse Beams effect, contact info, FAQ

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

This will generate a static export in the `out/` directory.

## Project Structure

```
website/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── canvas-reveal-effect.tsx
│   │   ├── pulse-beams.tsx
│   │   └── vortex.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Key Technologies

- **Next.js 14.2.5** - React framework
- **React 18.3.1** - UI library
- **TypeScript 5.5.3** - Type safety
- **Tailwind CSS 3.4.6** - Utility-first CSS
- **Framer Motion 11.3.19** - Animation library
- **Three.js 0.167.1** - 3D graphics
- **@react-three/fiber 8.16.8** - React renderer for Three.js
- **simplex-noise 4.0.1** - Noise generation for Vortex
- **Lucide React 0.408.0** - Icon library

## Business Information

- **Company**: Shweta Reddy Urban Designers
- **Location**: Rajouri Garden, New Delhi
- **Experience**: 25 years (since 2000)
- **Specializations**:
  - Landscape Architecture
  - Urban Planning
  - Commercial Spaces
  - Educational Spaces
- **Design Philosophy**: Sustainable design that respects environment and culture

## Performance Optimizations

- Static site generation with `output: 'export'`
- Optimized images from Unsplash CDN
- Code splitting with Next.js
- Lazy loading of components
- Minimal bundle size

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Shweta Reddy Urban Designers. All rights reserved.
