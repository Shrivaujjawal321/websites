# Silhouette Associates - Modern Architecture Website

A modern, fully responsive Next.js 14 website for Silhouette Associates, an architectural firm specializing in Healthcare Architecture, Heritage Conservation, and Commercial Spaces.

## Design Features

### Color Scheme
- **Fern Green Theme**: Natural medium yellowish-green color palette
  - Primary: `#4F7942` (Fern Green)
  - Secondary: `#33522B` (Dark Fern)
  - Accent: `#7BA36E` (Light Fern)

### Typography
- **Headings**: Libre Caslon Text (serif)
- **Body**: PT Sans (sans-serif)

### UI Components
The website features three unique animated components:

1. **Vortex** - Dynamic particle animation on the hero section
2. **Animated Grid Pattern** - Dotted surface effects on Services and Contact pages
3. **Animated Tooltip** - Interactive team member showcase on About page

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Particle Effects**: Simplex Noise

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
│   │   ├── animated-grid-pattern.tsx
│   │   ├── animated-tooltip.tsx
│   │   └── vortex.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── images/
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Pages

1. **Home** (`/`) - Hero with Vortex animation, about preview, services, featured projects
2. **About** (`/about`) - Company story, stats, team with animated tooltips, values
3. **Services** (`/services`) - Detailed service descriptions with animated grid pattern
4. **Portfolio** (`/portfolio`) - Filterable project gallery with 9 sample projects
5. **Contact** (`/contact`) - Contact form and information with animated grid pattern

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This will generate a static export in the `out/` directory due to the `output: 'export'` configuration.

## Features

- ✅ Fully responsive design
- ✅ Modern UI with custom animations
- ✅ Fern Green color theme throughout
- ✅ Custom typography (Libre Caslon Text + PT Sans)
- ✅ Interactive components (Vortex, Animated Grid, Tooltips)
- ✅ SEO optimized
- ✅ Static site generation ready
- ✅ Accessible design (WCAG AA compliant)
- ✅ Smooth scrolling and transitions
- ✅ Custom scrollbar styling
- ✅ Noise texture backgrounds for depth

## Business Information

- **Name**: Silhouette Associates
- **Location**: Defence Colony, Delhi NCR
- **Experience**: 10 years
- **Projects**: 135+ completed
- **Team**: 5 professionals
- **Specializations**:
  - Healthcare Architecture
  - Heritage Conservation
  - Commercial Spaces

### Contact Details
- **Phone**: +91-11-86055812, +91-8762098594
- **Email**: info@silhouetteassoc.com
- **Hours**: Mon-Fri 10AM-6PM, Sat 10AM-2PM

## Customization

### Changing Colors
Edit `tailwind.config.ts` to modify the color scheme:

```typescript
colors: {
  fern: {
    // Customize shades here
  },
  primary: '#4f7942',
  secondary: '#33522b',
  accent: '#7ba36e',
}
```

### Modifying Fonts
Update font imports in `app/layout.tsx` and Tailwind config.

### Adjusting Animations
Component animation parameters can be modified in their respective files:
- Vortex: `components/ui/vortex.tsx`
- Grid Pattern: `components/ui/animated-grid-pattern.tsx`
- Tooltips: `components/ui/animated-tooltip.tsx`

## Performance

- Optimized images with Next.js Image component
- Code splitting with App Router
- CSS optimization with Tailwind
- Framer Motion for performant animations
- Static generation for fast page loads

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved © 2025 Silhouette Associates

## Support

For questions or support, contact: info@silhouetteassoc.com
