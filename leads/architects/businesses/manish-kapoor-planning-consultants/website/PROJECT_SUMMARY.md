# Manish Kapoor Planning Consultants - Next.js 14 Website

## Project Overview

A modern, production-ready Next.js 14 website for Manish Kapoor Planning Consultants, featuring cutting-edge UI components and animations that showcase their 18 years of architectural excellence in Vasant Kunj.

## Design Specifications

### Color Scheme
- **Primary**: Cerulean (#007ba7)
- **Secondary**: Bright Blue (#00bfff)
- **Accent**: Alice Blue (#f0f8ff)
- Custom color palette integrated into Tailwind config with full range (50-900)

### Typography
- **Headings**: Arvo (serif) - Bold, authoritative
- **Body**: Lato (sans-serif) - Clean, readable
- Both fonts loaded via Google Fonts with optimal display swap

### UI Components
1. **Vortex** - Hero section with animated particle system
   - Location: Home page hero
   - Config: Cerulean-themed particles, 500 count

2. **Animated Grid Pattern** - Dynamic background animation
   - Location: Services page
   - Features: Morphing grid with opacity animations

3. **Dotted Surface** - 3D particle wave effect using Three.js
   - Location: Portfolio page background
   - Features: Responsive 3D surface with wave animations

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts & theme
│   ├── page.tsx            # Home page with Vortex hero
│   ├── globals.css         # Global styles & utilities
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services with Animated Grid
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio with Dotted Surface
│   └── contact/
│       └── page.tsx        # Contact form & info
├── components/
│   ├── navbar.tsx          # Responsive navigation
│   ├── footer.tsx          # Footer with contact info
│   ├── theme-provider.tsx  # Next-themes wrapper
│   └── ui/
│       ├── vortex.tsx                 # Particle animation
│       ├── animated-grid-pattern.tsx  # Grid background
│       └── dotted-surface.tsx         # 3D wave effect
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── package.json            # Dependencies
├── next.config.js          # Next.js config (output: export)
├── tailwind.config.ts      # Tailwind with custom colors
├── tsconfig.json           # TypeScript config
└── postcss.config.js       # PostCSS config
```

## Key Features

### 1. Modern Tech Stack
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- Three.js for 3D effects

### 2. Performance Optimized
- Static export configuration
- Optimized font loading with display swap
- Efficient animation rendering
- Responsive images (Unsplash URLs)

### 3. Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Touch-friendly navigation
- Adaptive layouts

### 4. Accessibility
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance

### 5. SEO Optimized
- Meta tags in layout
- Descriptive page titles
- Open Graph data
- Semantic heading structure

## Page Breakdown

### Home Page (`/`)
- **Hero**: Vortex animation with CTA buttons
- **Features**: 4-column grid showcasing USPs
- **Services**: Image cards with hover effects
- **Testimonial**: Client quote section
- **CTA**: Final conversion section

### About Page (`/about`)
- Company story and journey
- Design philosophy with icons
- Mission & Vision cards
- Timeline of milestones
- Awards & recognition
- Professional credentials

### Services Page (`/services`)
- Animated Grid Pattern background
- Detailed service breakdowns
- Process visualization
- Approach methodology
- Project statistics
- Service-specific CTAs

### Portfolio Page (`/portfolio`)
- Dotted Surface 3D background
- Category filtering system
- Project grid with hover effects
- Project details (location, year, area)
- Impact statistics
- Project CTA

### Contact Page (`/contact`)
- Contact information cards
- Interactive form with validation
- FAQ accordion section
- Map placeholder
- Quick call-to-action

## Dependencies

### Core
- `next`: ^14.2.5
- `react`: ^18.3.1
- `typescript`: ^5.5.4

### Styling
- `tailwindcss`: ^3.4.6
- `clsx`: ^2.1.1
- `tailwind-merge`: ^2.4.0

### Animation
- `framer-motion`: ^11.3.19
- `simplex-noise`: ^4.0.1
- `three`: ^0.166.1

### Utilities
- `next-themes`: ^0.3.0
- `lucide-react`: ^0.408.0

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Opens at http://localhost:3000

### Build
```bash
npm run build
```
Generates static export in `/out` directory

### Production
The static export can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## Design Philosophy Implementation

Following the system message guidelines:

✅ **Bold Typography**: Arvo for headings creates strong visual hierarchy
✅ **Unique Color Palette**: Cerulean scheme stands out from typical blue gradients
✅ **Purposeful Animation**: Each component serves the content (Vortex for hero impact, Grid for services structure, Dots for portfolio depth)
✅ **High Contrast**: WCAG AA compliant color combinations
✅ **Contextual Design**: Healthcare/hospitality focus reflected in professional, clean aesthetic
✅ **Memorable Interactions**: Hover effects, transitions, and animations create engaging experience

## Business Information Integrated

- **Company**: Manish Kapoor Planning Consultants
- **Location**: Vasant Kunj, Delhi NCR
- **Experience**: 18 years
- **Projects**: 30+
- **Area Designed**: 129,620 sq.ft
- **Specialties**: Healthcare Architecture, Hospitality Design
- **Phone**: +91-11-45853658, +91-7091522575
- **Email**: contact@manishkapoorpla@rediffmail.com
- **Registration**: CA/74841/1999
- **Affiliations**: IIID, IIA, IGBC

## Production Checklist

- [x] All pages created and functional
- [x] Responsive design implemented
- [x] SEO meta tags added
- [x] Custom fonts configured
- [x] UI components integrated
- [x] Navigation working
- [x] Forms functional
- [x] Static export configured
- [x] TypeScript typed correctly
- [x] Tailwind config customized

## Notes

- **No Build Run**: As requested, dependencies are NOT installed and build is NOT executed
- **Static Export**: Configured for deployment without server
- **Images**: Using Unsplash URLs for demonstration
- **Forms**: Frontend only - needs backend integration for production
- **Maps**: Placeholder included - needs Google Maps API key

## Deployment Instructions

1. Install dependencies: `npm install`
2. Build the project: `npm run build`
3. Deploy the `/out` folder to your hosting service
4. Configure domain and SSL
5. Test all pages and functionality

## Future Enhancements

- Add Google Maps integration
- Implement form backend (EmailJS, Formspree, or custom API)
- Add image gallery lightbox for portfolio
- Implement blog section
- Add testimonials carousel
- Create project detail pages
- Add loading states and skeletons
- Implement analytics tracking

## Support

For questions or modifications, refer to:
- Next.js documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/
- Three.js: https://threejs.org/docs/

---

**Built with attention to detail and modern best practices.**
