# Meera Bhatia Planning Studio - Website

A modern, production-ready Next.js 14 website for Meera Bhatia Planning Studio, featuring cutting-edge UI components and a sophisticated design system.

## Design Philosophy

This website embodies bold, intentional, and human-centric design principles:

- **Typography**: Gilda Display for headings, Sarabun for body text
- **Color Scheme**: Ochre/Golden Brown (#cc7722 primary, #996515 deep, #faf6f0 light)
- **Visual Identity**: Modern Contemporary with sustainable architecture focus
- **Interactive Elements**: Canvas Reveal Effect, Interactive Icon Cloud, Animated Grid Pattern

## Features

- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- Three.js/React Three Fiber for 3D effects
- Fully responsive design
- Static site export ready
- SEO optimized

## Project Structure

```
website/
├── app/                      # Next.js app router pages
│   ├── layout.tsx           # Root layout with navbar/footer
│   ├── page.tsx             # Home page (Canvas Reveal hero)
│   ├── about/               # About page
│   ├── services/            # Services page
│   ├── portfolio/           # Portfolio page (Animated Grid)
│   ├── contact/             # Contact page
│   └── globals.css          # Global styles
├── components/
│   ├── ui/                  # UI components
│   │   ├── canvas-reveal-effect.tsx
│   │   ├── interactive-icon-cloud.tsx
│   │   └── animated-grid-pattern.tsx
│   ├── navbar.tsx           # Navigation component
│   └── footer.tsx           # Footer component
├── lib/
│   └── utils.ts             # Utility functions (cn)
├── public/                  # Static assets
├── package.json             # Dependencies
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── README.md                # This file
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. Navigate to the website directory:
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\meera-bhatia-planning-studio\website"
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

Build the static site:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This will generate a static site in the `out/` directory.

### Preview Production Build

After building, you can preview the production build locally:

```bash
npm run start
# or
yarn start
# or
pnpm start
```

## Pages Overview

### Home Page (`/`)
- **Hero Section**: Canvas Reveal Effect with animated dots on hover
- **Services Overview**: Interactive Icon Cloud showcasing architectural tools
- **Why Choose Us**: Key differentiators and statistics
- **Testimonials**: Client feedback
- **CTA Section**: Call to action for project inquiries

### About Page (`/about`)
- Company story and journey
- Design philosophy
- Mission and vision
- Milestones timeline
- Awards and recognition
- Professional credentials

### Services Page (`/services`)
- Sustainable Architecture
- Commercial Spaces
- Healthcare Architecture
- Detailed service breakdown with deliverables and process
- Project statistics

### Portfolio Page (`/portfolio`)
- **Animated Grid Pattern**: Interactive background effect
- Project showcase with filtering by category
- Project details: location, year, area
- Project statistics

### Contact Page (`/contact`)
- Contact form with validation
- Office information
- Business hours
- FAQ section
- Google Maps integration

## Key Technologies

### Core Framework
- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **TypeScript**: Type-safe development

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Custom Color System**: Ochre/Golden Brown theme
- **Google Fonts**: Gilda Display & Sarabun

### Animation & 3D
- **Framer Motion**: Animation library
- **Three.js**: 3D graphics library
- **@react-three/fiber**: React renderer for Three.js
- **react-icon-cloud**: 3D icon cloud component

### UI Components
- **Lucide React**: Icon library
- **next-themes**: Theme provider
- **clsx + tailwind-merge**: Conditional class merging

## Custom Components

### Canvas Reveal Effect
Interactive WebGL-based dot matrix effect that reveals on hover. Used in the hero section.

**Props:**
- `animationSpeed`: Animation speed (default: 0.4)
- `colors`: Array of RGB color arrays
- `opacities`: Array of opacity values
- `dotSize`: Size of dots
- `showGradient`: Show gradient overlay

### Interactive Icon Cloud
3D rotating cloud of technology icons using react-icon-cloud.

**Props:**
- `iconSlugs`: Array of Simple Icons slugs

### Animated Grid Pattern
SVG-based animated grid with random square animations.

**Props:**
- `numSquares`: Number of animated squares
- `maxOpacity`: Maximum opacity for squares
- `duration`: Animation duration
- `repeatDelay`: Delay between repeats

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  primary: {
    DEFAULT: "#cc7722",
    deep: "#996515",
    light: "#faf6f0",
  },
}
```

### Fonts
Fonts are imported in `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Gilda+Display&family=Sarabun:wght@300;400;500;600;700&display=swap');
```

### Content
All content is embedded in the page components. To update:
- Edit page files in `app/` directory
- Update contact information in `components/footer.tsx`
- Modify navigation links in `components/navbar.tsx`

## Deployment

### Static Export

This site is configured for static export. After building:

1. The `out/` directory contains the complete static site
2. Deploy the `out/` directory to any static hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3
   - Any web server

### Vercel Deployment

```bash
npm install -g vercel
vercel
```

### Netlify Deployment

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=out
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Static site generation for fast loading
- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Minimal JavaScript bundle
- CSS optimization with Tailwind

## SEO

- Metadata configured in each page
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images
- Mobile-friendly design

## Accessibility

- WCAG AA compliant color contrast
- Keyboard navigation support
- Screen reader friendly
- Focus indicators
- Semantic HTML

## License

Copyright © 2024 Meera Bhatia Planning Studio. All rights reserved.

## Contact

For questions or support:
- Email: info@meerabhatiaplan.com
- Phone: +91-9949136106
- Address: Malviya Nagar, Delhi NCR, India

## Credits

Built with modern web technologies and design best practices.
