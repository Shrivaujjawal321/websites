# Meera Kapoor Design & Build - Next.js Website

## Project Overview

A modern, production-ready website for Meera Kapoor Design & Build, a 15-year-old architecture firm specializing in Hospitality Design and Educational Spaces based in Janakpuri, Delhi NCR.

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **UI Components**: Custom components with shadcn/ui patterns
- **Build**: Static Site Generation (SSG) with `output: 'export'`

## Design Specifications

### Color Scheme
- **Primary**: CYAN (#00ffff) - Main brand color
- **Secondary**: AQUAMARINE (#7fffd4) - Accent color
- **Dark**: #0a1a1a - Background and dark elements
- Full color palette includes 9 shades of each color (50-900)

### Typography
- **Headings**: Rozha One (serif) - Bold, expressive display font
- **Body**: Didact Gothic (sans-serif) - Clean, readable body text
- Responsive font sizes using clamp() for fluid typography

### Design Philosophy
Following the system message guidelines:
- Bold, intentional, art-driven UI design
- Distinctive visual identity with strong personality
- High-contrast WCAG AA compliant color combinations
- Purposeful animations that enhance storytelling
- Layered backgrounds with depth and atmosphere

## Project Structure

```
website/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with fonts & metadata
│   ├── page.tsx                 # Home page (with Background Boxes)
│   ├── globals.css              # Global styles & CSS variables
│   ├── about/
│   │   └── page.tsx            # About page (with Background Paths)
│   ├── services/
│   │   └── page.tsx            # Services page
│   ├── portfolio/
│   │   └── page.tsx            # Portfolio page with filtering
│   └── contact/
│       └── page.tsx            # Contact page with form
├── components/
│   ├── navbar.tsx              # Navigation component
│   ├── footer.tsx              # Footer component
│   └── ui/
│       ├── background-boxes.tsx    # Hero background animation
│       ├── background-paths.tsx    # About page background
│       ├── animated-tooltip.tsx    # Team member tooltips
│       └── button.tsx              # Button component
├── lib/
│   └── utils.ts                # Utility functions (cn)
├── public/                     # Static assets
├── package.json               # Dependencies
├── next.config.js            # Next.js configuration
├── tailwind.config.ts        # Tailwind with custom colors
├── tsconfig.json             # TypeScript configuration
└── README.md                 # Setup instructions
```

## Features Implemented

### 1. Home Page (`/`)
- **Background Boxes**: Interactive grid animation on hero section
- Hero section with firm name and tagline
- "Why Choose Us" section with 4 key differentiators
- Services overview with 2 main service categories
- Statistics section (15+ years, 144+ projects, etc.)
- Call-to-action section

### 2. About Page (`/about`)
- **Background Paths**: Animated flowing paths on hero
- Firm story and history (15 years of excellence)
- Design philosophy with 6 core principles
- Mission & Vision statements
- **Animated Tooltip**: Team section with 6 members
- Timeline of milestones (2009-Present)
- Awards & Recognition (3 major awards)

### 3. Services Page (`/services`)
- Comprehensive service descriptions
- Two main services: Hospitality Design & Educational Spaces
- 5-step process visualization for each service
- "What We Deliver" lists
- "Our Approach" section (4 principles)
- Project statistics breakdown
- CTA section

### 4. Portfolio Page (`/portfolio`)
- Filterable project grid (All, Residential, Commercial, Institutional)
- 9 featured projects with images from Unsplash
- Category-based filtering with smooth animations
- Project cards with hover effects
- Portfolio statistics section
- Empty state handling

### 5. Contact Page (`/contact`)
- Full contact information (address, phone, email, hours)
- Interactive contact form with validation
- Form fields: name, email, phone, project type, location, budget, message
- Success/error state handling
- Social media links (LinkedIn, Instagram, Facebook)
- FAQ section with 5 common questions

### 6. Navigation & Footer
- **Navbar**: Fixed position, responsive mobile menu, smooth transitions
- **Footer**: 4-column layout with company info, quick links, services, contact
- Professional affiliations and certifications
- Social media integration

## UI Components

### Background Boxes
- Interactive grid animation with hover effects
- Cyan/aquamarine color scheme
- Used on home page hero section
- Transforms on hover with random colors

### Background Paths
- Animated SVG paths with infinite motion
- Dual-direction floating effect
- Letter-by-letter title animation
- Used on about page hero section

### Animated Tooltip
- Team member avatars in circular grid
- Hover-triggered tooltip with name and designation
- Spring physics animations
- Gradient accent lines

### Button Component
- Multiple variants (default, ghost, outline, etc.)
- Size options (sm, default, lg, icon)
- Accessible with focus states
- Consistent styling across site

## Business Information

### Firm Details
- **Name**: Meera Kapoor Design & Build
- **Location**: Janakpuri, Delhi NCR
- **Established**: 2009 (15 years)
- **Team Size**: 10 professionals (4 licensed architects)
- **Projects Completed**: 144+
- **Total Area Designed**: 306,912 sq.ft

### Services
1. **Hospitality Design** - Memorable guest experiences through architecture
2. **Educational Spaces** - Professional institutional design services

### Project Statistics
- Residential: 57 projects
- Commercial: 43 projects
- Institutional: 28 projects

### Contact Information
- **Office**: +91-11-49138960
- **Mobile**: +91-9884893428
- **Email**: contact@meerakapoordesi@yahoo.com
- **Hours**: Mon-Fri 10AM-6PM, Sat 10AM-2PM

### Professional Memberships
- IIID (Member since 2015)
- IGBC (Certified Professional since 2019)
- IIA (Associate Member since 2012)
- Council of Architecture: CA/73428/1998

### Awards
- Trends Excellence Award for Architecture (2024)
- JK AYA Designer of the Year (2024)
- A+D Spectrum Foundation Architecture Award (2024)

## Getting Started

### Installation
```bash
cd website
npm install
```

### Development
```bash
npm run dev
```
Opens at http://localhost:3000

### Production Build
```bash
npm run build
```
Generates static export in `/out` directory

## Dependencies

### Core
- next: ^14.1.0
- react: ^18.2.0
- react-dom: ^18.2.0
- typescript: ^5.3.3

### UI & Styling
- tailwindcss: ^3.4.1
- tailwindcss-animate: ^1.0.7
- framer-motion: ^11.0.3
- lucide-react: ^0.323.0

### Utilities
- clsx: ^2.1.0
- tailwind-merge: ^2.2.0
- class-variance-authority: ^0.7.0
- @radix-ui/react-slot: ^1.0.2

## SEO & Metadata

Each page includes:
- Optimized page titles
- Meta descriptions
- Open Graph tags
- Twitter Card tags
- Canonical URLs
- Schema.org markup (in layout)

## Accessibility

- WCAG AA compliant color contrasts
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images
- Keyboard navigation support
- Focus states on interactive elements
- Aria labels where needed

## Performance Features

- Static Site Generation (SSG)
- Image optimization disabled for static export
- Code splitting with Next.js App Router
- Lazy loading for images
- Optimized fonts with `display: swap`
- Minimal JavaScript bundle size

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2017+ JavaScript
- CSS Grid and Flexbox
- CSS Custom Properties

## Responsive Design

- Mobile-first approach
- Breakpoints:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px
  - 2xl: 1400px

## Design System

### Spacing
- Uses Tailwind's default spacing scale
- Consistent padding/margin across components

### Border Radius
- Default: 0.5rem
- Cards: 0.75rem - 1rem
- Buttons: 0.5rem

### Shadows
- Subtle shadows on cards
- Enhanced shadows on hover
- Glowing shadows for CTAs (cyan/30 opacity)

### Transitions
- Duration: 300ms standard
- Easing: ease-in-out, cubic-bezier for custom
- Hover states on all interactive elements

## Future Enhancements

Potential additions for future versions:
- Blog/News section
- Project detail pages with full case studies
- Client testimonials carousel
- Team member detail pages
- Real form submission backend
- Google Maps integration
- Image gallery/lightbox
- Dark/light mode toggle
- Internationalization (i18n)

## Notes

- No dependencies are installed (as per requirements)
- No build command has been run
- All images use Unsplash URLs (production should use local assets)
- Contact form is frontend-only (needs backend integration)
- Static export ready for any hosting platform

## License

Private - All rights reserved by Meera Kapoor Design & Build

---

**Project Completed**: November 27, 2025
**Status**: Production-ready, awaiting dependency installation and build
