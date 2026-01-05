# Anita Menon Design Workshop - Next.js Website

A modern, beautifully designed website for Anita Menon Design Workshop, built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Design Highlights

### Color Palette
- **Primary**: Lime Green (HSL: 84, 81%, 44%) - Fresh, vibrant, and eco-friendly
- **Secondary**: Slate (HSL: 215, 28%, 17%) - Professional and sophisticated
- **Background**: Clean white/dark slate depending on theme

### Typography
- **Display Font**: Playfair Display - Elegant serif for headings
- **Body Font**: IBM Plex Sans - Clean, readable sans-serif for content

### UI Components Used
1. **Vortex** - Dynamic particle animation for hero section
2. **Dotted Surface** - 3D wave animation for about page background

### Unique Features
- Grain texture overlay for sophisticated feel
- Lime & Slate color combination (unique among architect sites)
- Expressive typography with Playfair Display
- Smooth animations with Framer Motion
- Fully responsive design
- Static export ready

## Project Structure

```
nextjs-website/
├── app/
│   ├── layout.tsx         # Root layout with ThemeProvider
│   ├── page.tsx           # Homepage with Vortex hero
│   ├── globals.css        # Global styles and custom animations
│   ├── about/
│   │   └── page.tsx       # About page with DottedSurface
│   ├── services/
│   │   └── page.tsx       # Services page
│   ├── portfolio/
│   │   └── page.tsx       # Portfolio gallery
│   └── contact/
│       └── page.tsx       # Contact form
├── components/
│   ├── navbar.tsx         # Responsive navigation
│   ├── footer.tsx         # Footer with contact info
│   └── ui/
│       ├── vortex.tsx     # Vortex particle animation
│       └── dotted-surface.tsx  # 3D dotted wave animation
├── lib/
│   └── utils.ts           # Utility functions
├── public/
│   └── images/            # Project images (copy from ../website/assets/images/)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js         # Configured for static export
└── postcss.config.js
```

## Business Information

- **Name**: Anita Menon Design Workshop
- **Location**: Preet Vihar, Delhi NCR, India
- **Phone**: +91-11-68527181, +91-8763028470
- **Email**: contact@anitamenondesig@gmail.com
- **Services**:
  - Sustainable Architecture
  - Interior Architecture
  - Urban Planning
- **Stats**: 116+ projects, 23 years experience, 3 team members
- **Tagline**: "Sustainable design that respects environment and culture"

## Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Copy images**:
   Copy all images from `../website/assets/images/` to `public/images/`

3. **Run development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

4. **Build for production**:
   ```bash
   npm run build
   ```
   This creates a static export in the `out/` directory

5. **Preview production build**:
   ```bash
   npm run start
   ```

## Dependencies

### Core
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **tailwind-merge & clsx** - Class name utilities

### Animation
- **Framer Motion** - Animation library
- **simplex-noise** - Noise generation for Vortex
- **Three.js** - 3D library for DottedSurface

### UI Enhancement
- **next-themes** - Theme switching
- **lucide-react** - Icon library

## Pages Overview

### Home (`/`)
- Vortex particle hero with business name
- Services overview with icon cards
- Statistics section
- Featured projects gallery
- CTA section

### About (`/about`)
- DottedSurface background animation
- Company story and history
- Credentials showcase
- Core values with icons

### Services (`/services`)
- Detailed service descriptions
- Key features and deliverables
- Process overview
- Service-specific CTAs

### Portfolio (`/portfolio`)
- Project grid with category filters
- Hover effects showing project details
- Location and category tags
- Statistics section

### Contact (`/contact`)
- Contact information cards
- Contact form with validation
- Business hours
- Why choose us section

## Design Philosophy

This website follows the UI aesthetics guidelines with:
- **Expressive Typography**: Playfair Display for personality
- **Unique Color Palette**: Lime & Slate (not overused combinations)
- **Purposeful Motion**: Framer Motion for meaningful animations
- **Atmospheric Backgrounds**: Grain texture and 3D elements
- **Accessible Design**: WCAG AA color contrast
- **Brand Narrative**: Every element serves the sustainable architecture story

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive
- Progressive enhancement

## Notes

- Images need to be manually copied from the original website
- The site is configured for static export (no server-side rendering)
- All components are client-side rendered for animation support
- Theme switching supported (light/dark modes)

---

Built with attention to detail and commitment to excellence.
