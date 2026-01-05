# Defence Colony Space Designers - Next.js 14 Website

## Project Overview

A modern, production-ready Next.js 14 website for Defence Colony Space Designers, a premier architecture firm in South Extension, Delhi NCR, with 20 years of experience and 148+ completed projects.

## Design Philosophy

This website embodies **bold, art-driven UI design** principles with:
- **Distinctive Visual Identity**: Custom ivory/warm white color scheme (#fffff0 primary, #faf7f2 warm)
- **Expressive Typography**: Playfair Display for headings, Work Sans for body text
- **Purposeful Animations**: Canvas Reveal effects, Background Boxes, and Icon Cloud components
- **Brand Storytelling**: Every design choice serves the architectural narrative

## Technology Stack

- **Framework**: Next.js 14.2.5 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom color tokens
- **Animations**: Framer Motion
- **3D Graphics**: Three.js with @react-three/fiber
- **Icons**: Lucide React
- **Build Output**: Static export (output: 'export')

## Project Structure

```
website/
├── app/
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Homepage with Canvas Reveal hero
│   ├── globals.css          # Global styles
│   ├── about/
│   │   └── page.tsx         # About page
│   ├── services/
│   │   └── page.tsx         # Services with Background Boxes
│   ├── portfolio/
│   │   └── page.tsx         # Portfolio gallery
│   └── contact/
│       └── page.tsx         # Contact form with Icon Cloud
├── components/
│   ├── navbar.tsx           # Responsive navigation
│   ├── footer.tsx           # Footer with contact info
│   └── ui/
│       ├── canvas-reveal-effect.tsx  # 3D shader effect
│       ├── background-boxes.tsx      # Interactive grid
│       └── icon-cloud.tsx            # Floating icons
├── lib/
│   └── utils.ts             # Utility functions (cn)
├── public/                  # Static assets
├── package.json             # Dependencies
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration
└── tsconfig.json            # TypeScript configuration
```

## Key Features

### 1. Homepage
- **Hero Section**: Canvas Reveal effect with animated dot matrix on hover
- Interactive statistics display (148+ projects, 20+ years, 87K+ sq.ft)
- Services overview with icon cards
- "Why Choose Us" section with 4 key differentiators
- Call-to-action sections

### 2. About Page
- Company story and history
- Design philosophy with 5 core principles
- Mission & Vision statements
- Timeline of milestones (2004-Present)
- Credentials & professional affiliations (IGBC, IIA, CA registration)

### 3. Services Page
- **Background Boxes Effect**: Interactive animated grid background
- Three main services with detailed breakdowns:
  - Urban Planning
  - Interior Architecture
  - Hospitality Design
- Process workflow (5 steps)
- Project statistics (59 residential, 44 commercial, 29 institutional)

### 4. Portfolio Page
- Filterable project gallery (All, Residential, Commercial, Institutional)
- 8 sample projects with Unsplash images
- Smooth animations on filter change
- Project cards with hover effects

### 5. Contact Page
- **Icon Cloud**: Animated floating architecture icons
- Comprehensive contact form with validation
- Contact information cards (address, phone, email, hours)
- FAQ accordion section (5 common questions)
- Success message on form submission

## Design System

### Color Palette
```css
Ivory: #fffff0      /* Primary background */
Warm White: #faf7f2 /* Secondary background */
Warm Beige: #e8e4dd /* Tertiary background */
Dark Text: #1a1a1a  /* Primary text */
Bronze: #cd7f32     /* Accent/CTA */
Gold: #d4af37       /* Hover states */
Terracotta: #e07856 /* Accent variation */
```

### Typography
- **Headings**: Playfair Display (400, 700, 900)
- **Body**: Work Sans (300-700)
- **Scale**: Fluid responsive sizing with clamp()

### Animations
- Fade in/slide up on scroll (Framer Motion)
- Canvas Reveal shader effects (Three.js)
- Background Boxes interactive hover
- Icon Cloud continuous motion
- Smooth page transitions

## Business Information

**Firm Name**: Defence Colony Space Designers
**Location**: South Extension, Delhi NCR
**Experience**: 20 years
**Projects**: 148+ completed
**Total Area**: 87,622 sq.ft
**Team**: 10 professionals (7 licensed architects)

**Contact**:
- Office: +91-11-35856449
- Mobile: +91-9894090773
- Email: contact@defencecolonysp@gmail.com

**Credentials**:
- Council of Architecture: CA/38887/2000
- IGBC: Certified Professional Member (2021)
- IIA: Associate Member (2015)

**Specializations**:
- Urban Planning
- Interior Architecture
- Hospitality Design

**Design Philosophy**: Sustainable design that respects environment and culture

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Build
```bash
npm run build
```
Creates static export in `out/` directory

### Deployment
The `out/` directory can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Azure Static Web Apps

## Dependencies

### Production
- next: 14.2.5
- react: 18.3.1
- react-dom: 18.3.1
- framer-motion: 11.3.19
- three: 0.166.1
- @react-three/fiber: 8.16.8
- clsx: 2.1.1
- tailwind-merge: 2.4.0
- lucide-react: 0.408.0

### Development
- typescript: 5.5.3
- @types/node: 20.14.11
- @types/react: 18.3.3
- @types/three: 0.166.0
- tailwindcss: 3.4.6
- postcss: 8.4.39
- autoprefixer: 10.4.19
- eslint: 8.57.0

## SEO Optimization

Each page includes:
- Descriptive meta titles
- Keyword-rich descriptions
- Semantic HTML structure
- Accessible navigation
- Fast loading with Next.js optimization

## Accessibility

- WCAG AA compliant color contrast
- Keyboard navigation support
- Semantic HTML elements
- Alt text for images (when added)
- Focus states on interactive elements
- Reduced motion support

## Performance Features

- Static site generation
- Image optimization (when using next/image with real images)
- Code splitting
- Lazy loading
- Optimized fonts with next/font
- Efficient animations with Framer Motion

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2017+ JavaScript
- CSS Grid & Flexbox
- WebGL for 3D effects

## Customization Notes

To customize the site:
1. **Colors**: Edit `tailwind.config.ts`
2. **Fonts**: Change imports in `app/layout.tsx`
3. **Content**: Update page components in `app/*/page.tsx`
4. **Components**: Modify in `components/` directory
5. **Images**: Add to `public/` and update image paths

## Production Checklist

- [ ] Replace Unsplash images with real project photos
- [ ] Add actual project content to portfolio
- [ ] Configure contact form backend (email service)
- [ ] Add Google Analytics or tracking
- [ ] Set up proper error pages (404, 500)
- [ ] Add sitemap.xml
- [ ] Configure robots.txt
- [ ] Test on multiple devices
- [ ] Run Lighthouse audit
- [ ] Set up domain and SSL

## Future Enhancements

Potential additions:
- Project detail pages
- Team member profiles
- Blog/insights section
- Client testimonials carousel
- Virtual office tour
- Award showcase
- Press & media section
- Career opportunities page

## Notes

- All components are client-side ("use client") for interactive features
- Static export ready for easy deployment
- Fully responsive design (mobile-first approach)
- Custom scrollbar styling
- Smooth scroll behavior
- Professional color scheme aligned with architecture industry

---

**Generated**: November 27, 2024
**Next.js Version**: 14.2.5
**Status**: Production Ready (pending content updates)
