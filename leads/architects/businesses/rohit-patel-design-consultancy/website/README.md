# Rohit Patel Design Consultancy - Website

A modern, responsive Next.js 14 website for Rohit Patel Design Consultancy, featuring innovative UI components and a unique Tyrian Purple color scheme.

## Design Features

### Color Scheme
- **Primary Color**: Tyrian Purple (#66023C)
- **Dark Accent**: #400226
- **Light Accent**: #993366
- Deep red-purple theme throughout the site

### Typography
- **Headings**: Cormorant (serif)
- **Body**: Raleway (sans-serif)
- Custom font loading via Google Fonts

### UI Components
1. **Background Paths** - Animated SVG paths creating dynamic backgrounds
2. **Pulse Beams** - Flowing gradient animations with connection points
3. **Icon Cloud** - Interactive 3D cloud of technology icons

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Components**: Custom UI components with Radix UI primitives

## Pages

1. **Home** - Hero section with stats, services overview, and CTA
2. **About** - Company story, credentials, mission & vision
3. **Services** - Detailed service offerings (Educational Spaces, Landscape Architecture, Heritage Conservation)
4. **Portfolio** - Project showcase with filtering
5. **Contact** - Contact form with business information

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
cd rohit-patel-design-consultancy/website
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This will create a static export in the `out` directory.

### Start Production Server

```bash
npm start
```

## Project Structure

```
website/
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
│   │   ├── background-paths.tsx
│   │   ├── pulse-beams.tsx
│   │   ├── icon-cloud.tsx
│   │   └── button.tsx
│   ├── navbar.tsx
│   └── footer.tsx
├── lib/
│   └── utils.ts
├── public/
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Configuration

### Static Export
The site is configured for static export with `output: 'export'` in `next.config.js`. This allows deployment to any static hosting service.

### Tailwind Custom Theme
Custom color palette defined in `tailwind.config.ts`:
- Primary colors (Tyrian Purple shades)
- Custom fonts (Cormorant, Raleway)
- Extended color system for dark mode support

## Business Information

**Rohit Patel Design Consultancy**
- **Location**: Karol Bagh, Delhi NCR, India
- **Phone**: +91-11-89195152, +91-99553-49318
- **Email**: contact@rohitpateldesig@yahoo.com
- **Experience**: 19 years
- **Team**: 13 professionals
- **Projects**: 46+ completed

### Services
1. Educational Spaces
2. Landscape Architecture
3. Heritage Conservation

## Design Principles

Following UI aesthetics guidelines:
- **Character-rich typography** - Cormorant and Raleway combination
- **Bold color choices** - Tyrian Purple theme, avoiding generic palettes
- **Purposeful motion** - Framer Motion animations that enhance storytelling
- **Layered backgrounds** - Gradient overlays and animated paths
- **Accessibility** - WCAG AA compliance maintained throughout

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images with Next.js Image component
- Code splitting with App Router
- Static generation for fast page loads
- Minimal JavaScript bundle size

## Deployment

The site can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- GitHub Pages
- Any static hosting service

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## License

© 2025 Rohit Patel Design Consultancy. All rights reserved.

## Support

For issues or questions, please contact the development team.
