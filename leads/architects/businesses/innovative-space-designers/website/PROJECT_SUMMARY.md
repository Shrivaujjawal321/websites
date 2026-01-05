# Innovative Space Designers - Next.js Website

## Project Overview

A modern, production-ready Next.js 14 website for **Innovative Space Designers**, an architectural firm based in Connaught Place, Delhi NCR, with 9 years of experience and 57+ completed projects.

## Business Information

- **Name:** Innovative Space Designers
- **Tagline:** Innovative solutions for modern living challenges
- **Location:** Connaught Place, Delhi NCR, India
- **Experience:** 9 years
- **Team Size:** 3 professionals
- **Projects Completed:** 57+
- **Contact:**
  - Phone: +91-11-69133122, +91-9989895631
  - Email: info@innovativespace.com
  - Hours: Mon-Fri 10AM-6PM, Sat 10AM-2PM

### Services
1. **Landscape Architecture** - Professional landscape design and planning
2. **Healthcare Architecture** - Medical facility design and planning
3. **Urban Planning** - Community and city development planning

## Design System

### Color Scheme (Mocha/Espresso Theme)
- **Primary (Mocha):** #967969
- **Espresso:** #3c2415
- **Cream/Light:** #f9f6f3
- Extended palette with shades from 50-900

### Typography
- **Headings:** Sorts Mill Goudy (serif) - Elegant, editorial serif font
- **Body:** Gudea (sans-serif) - Clean, readable sans-serif

### Design Philosophy
Following art-driven UI principles with:
- Bold, intentional design choices
- Strong visual hierarchy
- Expressive typography
- Sophisticated color combinations
- Purposeful animations with Framer Motion
- Accessible, WCAG-compliant design

## Technical Stack

### Core Technologies
- **Framework:** Next.js 14.1.0 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.4.1
- **Animations:** Framer Motion 11.0.3
- **3D Graphics:** Three.js + @react-three/fiber

### Key Dependencies
```json
{
  "react": "^18.2.0",
  "next": "14.1.0",
  "framer-motion": "^11.0.3",
  "three": "^0.161.0",
  "@react-three/fiber": "^8.15.16",
  "tailwind-merge": "^2.2.1",
  "clsx": "^2.1.0",
  "lucide-react": "^0.323.0"
}
```

## Project Structure

```
website/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── contact/
│   │   └── page.tsx          # Contact page with Pulse Beams
│   ├── portfolio/
│   │   └── page.tsx          # Portfolio page with filtering
│   ├── services/
│   │   └── page.tsx          # Services page with Background Boxes
│   ├── layout.tsx            # Root layout with navbar/footer
│   ├── page.tsx              # Home page with Canvas Reveal hero
│   └── globals.css           # Global styles
│
├── components/
│   ├── ui/
│   │   ├── canvas-reveal-effect.tsx    # 3D WebGL hero effect
│   │   ├── background-boxes.tsx        # Interactive grid pattern
│   │   └── pulse-beams.tsx            # Animated connection beams
│   ├── navbar.tsx            # Navigation component
│   └── footer.tsx            # Footer component
│
├── lib/
│   └── utils.ts              # Utility functions (cn helper)
│
├── public/
│   └── images/               # Static images folder
│
├── package.json              # Dependencies
├── next.config.js            # Next.js config (static export)
├── tailwind.config.ts        # Tailwind config (custom colors/fonts)
├── tsconfig.json             # TypeScript config
├── postcss.config.js         # PostCSS config
└── .eslintrc.json           # ESLint config
```

## Special UI Components

### 1. Canvas Reveal Effect (Hero Section)
- **Location:** Home page hero
- **Technology:** Three.js + WebGL shaders
- **Features:**
  - Animated dot matrix pattern
  - Mouse hover interaction
  - Customizable colors (mocha theme)
  - Smooth reveal animation
  - Performance optimized (60fps cap)

### 2. Background Boxes
- **Location:** Services page header
- **Technology:** Framer Motion
- **Features:**
  - 3D transformed grid pattern
  - Hover color transitions
  - Mocha color scheme
  - SVG decorative elements

### 3. Pulse Beams
- **Location:** Contact page header
- **Technology:** SVG + Framer Motion
- **Features:**
  - Animated gradient paths
  - Connection point visualization
  - Continuous loop animations
  - Custom gradient colors (mocha theme)

## Pages Overview

### Home (`/`)
- Canvas Reveal hero with interactive animation
- About section preview
- Services grid with icons
- Featured projects (3 cards)
- CTA section

### About (`/about`)
- Hero section with team image
- Company story and credentials
- Statistics display (57+ projects, 9 years, 3 team members)
- Values section with icons
- CTA section

### Services (`/services`)
- Background Boxes animated header
- Three main services with detailed descriptions
- Deliverables list for each service
- Alternating image layout
- CTA section

### Portfolio (`/portfolio`)
- Category filter buttons (All, Residential, Commercial, Healthcare, Urban Planning)
- Project grid with 6 projects
- Hover animations on project cards
- Category badges
- CTA section

### Contact (`/contact`)
- Pulse Beams animated header
- Contact information with icons
- Working contact form
- Why Choose Us section
- Office hours display

## Getting Started

### Installation
```bash
# Navigate to project directory
cd website

# Install dependencies
npm install
```

### Development
```bash
# Run development server
npm run dev

# Open http://localhost:3000
```

### Build for Production
```bash
# Create static export
npm run build

# Output will be in /out directory
```

## Configuration

### Static Export
The site is configured for static export (`output: 'export'` in next.config.js), making it deployable to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

### Image Optimization
- Using Unsplash URLs for demo images
- Images set to `unoptimized: true` for static export
- Replace with actual project images in production

### Font Loading
- Sorts Mill Goudy loaded via Next.js font optimization
- Gudea loaded via Google Fonts CDN
- CSS variables for font family references

## Customization Guide

### Updating Business Information
- Edit contact details in `components/footer.tsx`
- Update hero text in `app/page.tsx`
- Modify about content in `app/about/page.tsx`

### Changing Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  mocha: {
    DEFAULT: '#967969',
    // ... other shades
  }
}
```

### Adding Projects
Edit project arrays in:
- `app/page.tsx` (featured projects)
- `app/portfolio/page.tsx` (full portfolio)

### Updating Services
Edit services arrays in:
- `app/page.tsx` (service preview)
- `app/services/page.tsx` (detailed services)

## Performance Optimizations

- Canvas effects capped at 60fps
- Lazy loading with viewport detection
- Optimized animations with Framer Motion
- Tree-shakeable Lucide icons
- CSS-based animations where possible
- Reduced motion respect via Framer Motion

## Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios meet WCAG AA standards
- Focus states on all interactive elements
- Responsive design for all screen sizes

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2020+ JavaScript features
- CSS Grid and Flexbox
- WebGL support for Canvas Reveal effect

## Next Steps

1. **Replace Demo Images:** Update Unsplash URLs with actual project photos
2. **Install Dependencies:** Run `npm install`
3. **Test Locally:** Run `npm run dev`
4. **Add Content:** Update project descriptions and details
5. **Form Integration:** Connect contact form to backend/email service
6. **SEO Optimization:** Add meta tags, Open Graph, Twitter cards
7. **Analytics:** Integrate Google Analytics or alternative
8. **Deploy:** Build and deploy to hosting service

## Deployment Checklist

- [ ] Install all dependencies
- [ ] Replace demo images with real photos
- [ ] Update all business information
- [ ] Test all pages and interactions
- [ ] Verify mobile responsiveness
- [ ] Test contact form
- [ ] Add Google Analytics
- [ ] Set up custom domain
- [ ] Build static export (`npm run build`)
- [ ] Deploy `/out` folder to hosting

## Support & Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Three.js Documentation](https://threejs.org/docs/)

---

**Built with modern web technologies and art-driven design principles.**
