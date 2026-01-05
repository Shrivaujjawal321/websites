# Ritu Gupta Design Workshop - Next.js Website

## Project Overview

A modern, elegant website for **Ritu Gupta Design Workshop**, a prestigious architecture firm based in Rajouri Garden, Delhi NCR. The website showcases their 19 years of architectural excellence through a unique design system featuring the Wenge color palette and premium UI components.

## Design System

### Color Scheme: Wenge
- **Primary:** `#645452` (Wenge - dark grayish-brown)
- **Dark:** `#3D3332` (Deep Wenge)
- **Light:** `#8A7573` (Light Wenge accents)

This sophisticated color palette creates a warm, earthy, professional aesthetic that reflects the firm's blend of traditional and modern design principles.

### Typography
- **Headings:** Alegreya (serif) - Elegant and authoritative
- **Body:** Source Sans 3 (sans-serif) - Clean and readable

### Premium UI Components Implemented

1. **Canvas Reveal Effect**
   - Interactive hover effects on service cards
   - Animated dot matrix with custom Wenge color schemes
   - Creates engaging visual experience on homepage and services

2. **Animated Tooltip**
   - Showcases team members on the homepage
   - Smooth spring animations with rotation effects
   - Custom styling with Wenge color theme

3. **Animated Grid Pattern (Dotted Surface)**
   - Hero section backgrounds on all pages
   - Subtle animated dots creating depth
   - Masked gradient for sophisticated look

## Technical Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **3D Graphics:** Three.js + React Three Fiber
- **Icons:** Lucide React
- **Build:** Static export (`output: 'export'`)

## Pages

### 1. Home (`/`)
- Hero section with Animated Grid Pattern background
- Animated team member tooltips
- Service cards with Canvas Reveal Effect
- Statistics section
- Featured projects gallery
- Call-to-action section

### 2. About (`/about`)
- Company story and history
- Core values with icon cards
- Credentials and statistics
- Mission statement
- 19 years of experience highlighted

### 3. Services (`/services`)
- Four main services with detailed descriptions:
  - Residential Design
  - Hospitality Design
  - Landscape Architecture
  - Sustainable Architecture
- Canvas Reveal Effect on service cards
- Process timeline
- What We Deliver sections

### 4. Portfolio (`/portfolio`)
- Filterable project gallery (All, Residential, Hospitality, Landscape, Sustainable)
- 9 featured projects with hover effects
- Project categorization and details
- Performance statistics

### 5. Contact (`/contact`)
- Contact form with validation
- Office information (address, phone, email, hours)
- Map placeholder
- Direct call-to-action

## Business Information

- **Name:** Ritu Gupta Design Workshop
- **Location:** Rajouri Garden, Delhi NCR
- **Phone:** +91-11-52306171
- **Email:** info@rituguptadesign.com
- **Established:** 2006 (19 years experience)
- **Projects:** 133+ completed
- **Team Size:** 12 professionals
- **Tagline:** "Innovative solutions for modern living challenges"

## Features

### User Experience
- Fully responsive design (mobile, tablet, desktop)
- Smooth scroll behavior
- Page transition animations
- Interactive hover effects
- Accessible color contrast (WCAG AA compliant)
- Custom scrollbar styling

### Performance
- Static site generation for fast loading
- Optimized images (Unsplash CDN)
- Code splitting with Next.js
- Lazy loading of components

### Design Principles
- Bold, intentional design (following UI aesthetics guidelines)
- Art-driven interface with personality
- Clean, elegant execution
- Brand-specific storytelling
- Context-aware visual identity

## Installation & Development

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
Visit `http://localhost:3000`

### Build for Production
```bash
npm run build
```
Static files generated in `/out` directory

### Deployment
The site is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## File Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Home page
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── ui/
│       ├── canvas-reveal-effect.tsx
│       ├── animated-tooltip.tsx
│       └── animated-grid-pattern.tsx
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Unique Design Elements

1. **Wenge Color Theme** - Warm, earthy tones distinct from typical architecture websites
2. **Serif-Sans Combination** - Alegreya headings add elegance while Source Sans 3 maintains readability
3. **Canvas Reveal Effects** - Interactive 3D particle animations on service cards
4. **Animated Grid Backgrounds** - Subtle movement adds depth without distraction
5. **Team Tooltips** - Engaging way to showcase the team on homepage
6. **Gradient Overlays** - Sophisticated layering on project images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast compliance (WCAG AA)
- Reduced motion support in animations
- Alt text for all images

## Future Enhancements

- Blog section for design insights
- Project detail pages with full case studies
- Client testimonials carousel
- Newsletter subscription
- Multi-language support (Hindi/English)
- Dark mode toggle
- Project search and advanced filters

## Credits

- **Design System:** Custom Wenge theme
- **UI Components:** Aceternity UI (Canvas Reveal, Animated Tooltip, Grid Pattern)
- **Images:** Unsplash (placeholder images)
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Alegreya, Source Sans 3)

## License

Copyright © 2025 Ritu Gupta Design Workshop. All rights reserved.

---

**Built with attention to detail and architectural precision.**
