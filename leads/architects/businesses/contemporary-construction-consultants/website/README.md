# Contemporary Construction Consultants - Next.js Website

A modern, high-performance website built with Next.js 14, featuring Electric Blue color scheme, advanced animations, and stunning UI components.

## Features

- ⚡ **Next.js 14** with App Router and static export
- 🎨 **Electric Blue Design** with Bebas Neue + Source Sans Pro typography
- ✨ **Advanced Components**: Canvas Reveal, Animated Grid, Framer Motion animations
- 📱 **Fully Responsive** design for all devices
- 🎭 **Smooth Animations** with Framer Motion
- 🔥 **Modern UI/UX** with glassmorphism and gradient effects
- ⚙️ **TypeScript** for type safety
- 🎯 **SEO Optimized** with proper meta tags

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Fonts**: Bebas Neue, Source Sans Pro

## Project Structure

```
website/
├── public/
│   └── images/           # Image assets
├── src/
│   ├── app/
│   │   ├── about/        # About page
│   │   ├── contact/      # Contact page
│   │   ├── portfolio/    # Portfolio page
│   │   ├── services/     # Services page
│   │   ├── globals.css   # Global styles
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Home page
│   └── components/
│       ├── layout/       # Navbar, Footer
│       └── ui/           # Reusable UI components
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Add images to `public/images/` directory:
   - project-1.jpg to project-8.jpg (portfolio projects)
   - service-1.jpg to service-3.jpg (service pages)
   - about-hero.jpg (about page)

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

Generate static HTML export:
```bash
npm run build
```

The static site will be generated in the `out/` directory.

### Preview Production Build

After building, preview the static site:
```bash
npm start
```

## Pages

- **Home** (`/`) - Hero section, featured projects, services overview, stats
- **About** (`/about/`) - Company story, philosophy, milestones, awards
- **Services** (`/services/`) - Detailed service offerings, process, approach
- **Portfolio** (`/portfolio/`) - Project showcase with filtering
- **Contact** (`/contact/`) - Contact form, info, FAQs, map

## Components

### UI Components

- **Button** - Animated button with variants (primary, secondary, outline)
- **Card** - Glassmorphism card with hover effects
- **AnimatedGrid** - Canvas-based animated grid background
- **CanvasReveal** - Progressive reveal animation with canvas effects

### Layout Components

- **Navbar** - Fixed navigation with scroll effects and mobile menu
- **Footer** - Multi-column footer with links and contact info

## Color Scheme

Electric Blue theme with dark background:

```css
Primary Blue: #0047FF
Electric Cyan: #00E5FF
Electric Indigo: #1A1AFF
Dark Background: #0A0A0F
```

## Typography

- **Headings**: Bebas Neue (bold, condensed)
- **Body**: Source Sans Pro (clean, readable)

## Customization

### Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: {
    DEFAULT: '#0047FF',
    // ... other shades
  },
}
```

### Fonts

Update font imports in `src/app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
```

### Content

Update page content directly in:
- `src/app/page.tsx` (Home)
- `src/app/about/page.tsx` (About)
- `src/app/services/page.tsx` (Services)
- `src/app/portfolio/page.tsx` (Portfolio)
- `src/app/contact/page.tsx` (Contact)

## Performance Optimization

- Static export for fast loading
- Image optimization (requires adding actual images)
- Code splitting with Next.js App Router
- CSS optimization with Tailwind
- Lazy loading for animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

This site can be deployed to:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **GitHub Pages** (static export)
- **AWS S3 + CloudFront**
- Any static hosting service

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## License

© 2024 Contemporary Construction Consultants. All rights reserved.

## Support

For support or inquiries:
- Email: info@contemporarycon.com
- Phone: +91-8865335511
- Location: Chanakyapuri, Delhi NCR
