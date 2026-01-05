# Quick Start Guide

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## Installation

```bash
# Navigate to the project directory
cd website

# Install all dependencies
npm install
```

## Development

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

## Building for Production

```bash
# Create an optimized production build
npm run build
```

This will generate a static export in the `out` folder that can be deployed to any static hosting service.

## Project Structure

```
website/
├── app/                    # Pages (Next.js App Router)
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── ui/               # UI components (Background Boxes, Pulse Beams, Icon Cloud)
│   ├── navbar.tsx        # Navigation
│   └── footer.tsx        # Footer
├── lib/                  # Utility functions
└── public/              # Static assets
```

## Key Features

- **Background Boxes**: Interactive animated grid on homepage hero
- **Pulse Beams**: Animated SVG beams on services page
- **Icon Cloud**: 3D rotating icon display for expertise areas
- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: Framer Motion powered transitions
- **Contact Form**: Ready-to-integrate form (needs backend)

## Color Palette

- **Gold**: #c9a959 (Primary brand color)
- **Cream**: #f5f0e6 (Background)
- **Dark**: #2a2520 (Text and accents)

## Typography

- **Headings**: Cormorant Garamond (serif)
- **Body**: Nunito Sans (sans-serif)

## Pages Overview

1. **Home** (`/`) - Hero with Background Boxes, services overview, testimonials
2. **About** (`/about`) - Company story, philosophy, credentials, awards
3. **Services** (`/services`) - Pulse Beams hero, Icon Cloud, detailed services
4. **Portfolio** (`/portfolio`) - Project gallery with filtering
5. **Contact** (`/contact`) - Contact form, info, FAQ

## Next Steps

1. **Replace Placeholder Images**: Update Unsplash URLs with actual project photos
2. **Connect Contact Form**: Integrate with backend service (Formspree, EmailJS, etc.)
3. **Add Analytics**: Install Google Analytics or similar
4. **SEO Optimization**: Update meta descriptions and add Open Graph tags
5. **Deploy**: Push to Vercel, Netlify, or your preferred hosting

## Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Push to GitHub
2. Connect repository in Netlify
3. Build command: `npm run build`
4. Publish directory: `out`

### Manual Deployment
```bash
npm run build
# Upload contents of 'out' folder to your web server
```

## Support

For issues or questions about this project, refer to:
- README.md for general information
- PROJECT_SUMMARY.md for detailed documentation
- Next.js documentation: https://nextjs.org/docs
- Tailwind CSS documentation: https://tailwindcss.com/docs
- Framer Motion documentation: https://www.framer.com/motion/

## Common Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start           # Start production server (not needed for static export)

# Code Quality
npm run lint        # Run ESLint
```

## Tips

- The site uses static export, so all pages are pre-rendered
- Framer Motion animations respect user's reduced motion preferences
- All components are server components by default except those using hooks
- The site is fully responsive - test on mobile devices
- Color contrast meets WCAG AA standards for accessibility
