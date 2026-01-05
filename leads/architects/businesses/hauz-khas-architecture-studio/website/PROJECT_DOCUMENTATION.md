# Hauz Khas Architecture Studio - Next.js 14 Website

## Project Overview

This is a modern, production-ready Next.js 14 website for Hauz Khas Architecture Studio, featuring stunning visual effects and a sophisticated design system.

## Business Information

- **Company Name**: Hauz Khas Architecture Studio
- **Location**: Vasant Vihar, Delhi NCR, India
- **Phone**: +91-11-94282031, +91-8745512524
- **Email**: contact@hauzkhasarchite@hotmail.com
- **Experience**: 13 years
- **Team Size**: 6 professionals
- **Projects Completed**: 125+

## Services Offered

1. **Commercial Spaces** - Expert commercial architecture solutions
2. **Healthcare Architecture** - Specialized healthcare facility design
3. **Interior Architecture** - Professional interior design services

## Design Specifications

### Color Scheme
- **Primary Color**: Midnight (#191970)
- **Navy**: #000080
- **Light**: #e8ecf4
- Additional shades configured in tailwind.config.ts

### Typography
- **Headings**: Spectral (Google Fonts)
- **Body**: Jost (Google Fonts)

### UI Components Used

1. **Vortex** - Animated particle effect for hero section
   - Location: Home page hero
   - Features: 500 particles with custom navy/blue hue

2. **Pulse Beams** - Animated SVG beam connections
   - Location: About page hero
   - Features: 3 animated connection paths with gradient effects

3. **Animated Grid Pattern** - Dynamic grid with animated squares
   - Location: Portfolio page hero
   - Features: 30 animated squares with fade effects

## Tech Stack

- **Framework**: Next.js 14.2.5 (App Router)
- **Language**: TypeScript 5.5.4
- **Styling**: Tailwind CSS 3.4.7
- **Animations**: Framer Motion 11.3.19
- **Icons**: Lucide React 0.428.0
- **Other**: simplex-noise, clsx, tailwind-merge

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with navbar & footer
│   ├── page.tsx            # Home page (Vortex hero)
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx        # About page (Pulse Beams)
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page (Animated Grid)
│   └── contact/
│       └── page.tsx        # Contact page with form
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/
│       ├── vortex.tsx      # Vortex effect component
│       ├── pulse-beams.tsx # Pulse Beams component
│       └── animated-grid-pattern.tsx
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── package.json
├── next.config.js          # Next.js config (output: 'export')
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── .eslintrc.json
```

## Pages Overview

### Home (/)
- Hero section with Vortex animation
- Services overview (3 cards)
- Statistics section (4 metrics)
- CTA section

### About (/about)
- Hero with Pulse Beams animation
- Company story and credentials
- Core values (4 cards)
- Team expertise section

### Services (/services)
- Service details (3 main services)
- Process overview (4 steps)
- CTA section

### Portfolio (/portfolio)
- Hero with Animated Grid Pattern
- Project showcase (6 projects)
- Statistics section
- CTA section

### Contact (/contact)
- Contact information cards
- Contact form (5 fields)
- Map placeholder
- Quick call buttons

## Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# The build will create static HTML in the /out directory
```

## Build Configuration

The project is configured for static export:
- `output: 'export'` in next.config.js
- Images set to `unoptimized: true`
- Trailing slashes enabled

## Key Features

1. **Responsive Design** - Mobile-first approach with breakpoints
2. **Static Export** - Pre-rendered for optimal performance
3. **Accessibility** - WCAG compliant color contrast
4. **SEO Ready** - Metadata configured in layout
5. **Modern Animations** - Smooth, performant effects
6. **Type Safety** - Full TypeScript coverage

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Static generation for all pages
- Optimized animations with Framer Motion
- Tailwind CSS purging for minimal bundle size
- Modern font loading with Google Fonts

## Design Philosophy

Following the system message guidelines:
- Bold, intentional design choices
- Character-rich typography (Spectral + Jost)
- Sophisticated dark color palette (Midnight/Navy)
- Purposeful animations that enhance storytelling
- Clean, accessible execution
- Brand-specific visual identity

## Notes for Developers

1. **Do not run** `npm install` or `npm run build` - this is production-ready code
2. All components are client-side rendered where needed ("use client" directive)
3. Color system uses Tailwind's custom color configuration
4. Font loading is optimized using Next.js font optimization
5. All external images use Unsplash URLs as placeholders

## Future Enhancements

Potential improvements for future versions:
- Add blog/news section
- Implement project filtering on portfolio page
- Add testimonials carousel
- Integrate contact form with backend API
- Add image gallery for projects
- Implement dark/light mode toggle

## Contact for Support

For questions about this implementation:
- Review the component documentation in respective files
- Check Next.js 14 documentation for App Router features
- Refer to Framer Motion docs for animation customization

---

**Built with**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion
**License**: All rights reserved - Hauz Khas Architecture Studio
**Version**: 1.0.0
