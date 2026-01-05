# Implementation Guide: Creative Design & Build Website

## Project Overview

A premium Next.js 14 website for Creative Design & Build architecture firm featuring:
- **Sage Green** color scheme (natural, professional aesthetic)
- **Sorts Mill Goudy + Assistant** typography pairing
- **Canvas Reveal** and **Dotted Surface** custom components
- 5 fully functional pages with rich content
- Static export ready for deployment

## Quick Start

### 1. Install Dependencies

```bash
cd website
npm install
```

### 2. Add Images

Place 12 images in `public/images/` directory:
- project-1.jpg through project-8.jpg
- service-hospitality.jpg, service-urban.jpg, service-landscape.jpg
- about-story.jpg

See `IMAGES_NEEDED.md` for detailed specifications.

### 3. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

### 4. Build for Production

```bash
npm run build
```

Static files will be generated in the `out/` directory.

## Design System

### Color Palette: Sage Green

```css
/* Primary Sage Palette */
--sage-50: #f6f8f6   /* Lightest - backgrounds */
--sage-100: #e3e9e3  /* Very light - secondary backgrounds */
--sage-200: #c7d3c7  /* Light - borders, dividers */
--sage-300: #a1b5a1  /* Medium light - secondary text */
--sage-400: #7a927a  /* Medium - accents */
--sage-500: #5f765f  /* Base - primary color */
--sage-600: #4a5d4a  /* Medium dark - hover states */
--sage-700: #3d4c3d  /* Dark - buttons, CTAs */
--sage-800: #333f33  /* Very dark - headings */
--sage-900: #2c352c  /* Darkest - body text */

/* Cream Accent Palette */
--cream-50: #fdfcfb  /* Lightest - primary background */
--cream-100: #faf8f5 /* Very light - cards */
--cream-200: #f5f1ea /* Light - subtle backgrounds */
--cream-300: #ebe5da /* Medium light - borders */
--cream-400: #dfd5c5 /* Medium - accents */
--cream-500: #d1c3ac /* Base - decorative elements */
```

### Typography

**Headings**: Sorts Mill Goudy (serif)
- Elegant, professional, architectural character
- Used for: h1, h2, h3, h4, section titles
- Weights: 400 (regular)

**Body**: Assistant (sans-serif)
- Clean, highly readable, modern
- Used for: paragraphs, buttons, labels, navigation
- Weights: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

**Type Scale** (responsive with clamp):
```css
--fs-display: clamp(2.5rem, 5vw, 4.5rem)  /* Hero titles */
--fs-h1: clamp(2.5rem, 5vw, 4rem)          /* Page titles */
--fs-h2: clamp(2rem, 4vw, 3.5rem)          /* Section titles */
--fs-h3: clamp(1.5rem, 3vw, 2.5rem)        /* Subsections */
--fs-h4: clamp(1.25rem, 2.5vw, 2rem)       /* Card titles */
--fs-body: clamp(1rem, 2vw, 1.125rem)      /* Body text */
```

## Custom Components

### 1. Canvas Reveal

Animated reveal effect that progressively shows content.

```tsx
<CanvasReveal
  revealFrom="left"    // 'left' | 'right' | 'top' | 'bottom'
  delay={0.2}          // Delay in seconds
>
  <YourContent />
</CanvasReveal>
```

**Use cases:**
- Hero section dramatic reveals
- Section introductions
- Image containers
- Call-to-action blocks

### 2. Dotted Surface

Subtle dotted background pattern with overlay option.

```tsx
<DottedSurface
  variant="light"      // 'default' | 'light' | 'dense'
  overlay={true}       // Adds opacity overlay
>
  <YourContent />
</DottedSurface>
```

**Use cases:**
- Section backgrounds
- Hero sections
- Decorative layers
- Adding texture to flat backgrounds

### 3. Animated Section

Scroll-triggered animations for content.

```tsx
<AnimatedSection
  direction="up"       // 'up' | 'down' | 'left' | 'right'
  delay={0}           // Delay in seconds
  stagger={false}     // Stagger children
>
  <YourContent />
</AnimatedSection>
```

**Use cases:**
- Section content reveals
- Card grids
- List items
- Text blocks

### 4. Project Card

Portfolio project showcase with hover effects.

```tsx
<ProjectCard
  title="Modern Residence"
  category="Residential"
  location="Defence Colony, Delhi"
  image="/images/project-1.jpg"
  href="/portfolio"
/>
```

### 5. Service Card

Service presentation with icon and description.

```tsx
<ServiceCard
  icon={<YourSVGIcon />}
  title="Hospitality Design"
  description="Create memorable experiences..."
  href="/services#hospitality"
/>
```

## Page Structure

### Homepage (`/`)
- **Hero**: Full viewport with canvas reveal animation
- **Services**: 3-column grid with service cards
- **Projects**: 2x2 grid of featured projects
- **Stats**: Company achievements (17+ years, 30+ projects)
- **Testimonial**: Client quote with styling
- **CTA**: Call-to-action section

### About (`/about`)
- **Hero**: Page title with subtitle
- **Story**: Two-column layout with image + text
- **Philosophy**: Design principles in grid
- **Mission/Vision**: Side-by-side colored blocks
- **Timeline**: Chronological milestones
- **Credentials**: Awards and memberships

### Services (`/services`)
- **Hero**: Page introduction
- **Overview**: Service description
- **Service Details**: 3 major services with alternating layouts
- **Approach**: 4 principles in grid
- **Statistics**: Project breakdown
- **CTA**: Free consultation offer

### Portfolio (`/portfolio`)
- **Hero**: Page title
- **Stats**: Key metrics in 4-column grid
- **Projects**: 3-column grid of all projects
- **Categories**: Service breakdown with icons
- **Philosophy**: Design approach statement
- **CTA**: Project inquiry

### Contact (`/contact`)
- **Hero**: Page introduction
- **Contact Info**: Left column with details
- **Form**: Right column with submission form
- **FAQ**: Common questions accordion-style
- **CTA**: Phone call option

## Styling Utilities

### CSS Classes

```css
/* Layout */
.section-padding       /* Responsive vertical padding */
.container-custom      /* Max-width container with padding */

/* Buttons */
.btn-primary          /* Sage filled button */
.btn-secondary        /* Sage outlined button */

/* Effects */
.card-hover           /* Lift on hover */
.link-underline       /* Animated underline */
.dotted-surface       /* Dotted background */
.sage-gradient        /* Sage color gradient */
.cream-gradient       /* Cream color gradient */
```

### Animation Classes

```css
.reveal               /* Base reveal class */
.revealed             /* Active revealed state */
.stagger              /* Stagger children animations */
```

## SEO Implementation

### Meta Tags
Each page includes:
- Title (optimized for search)
- Description (compelling, keyword-rich)
- Keywords (relevant architecture terms)
- Open Graph tags (social sharing)
- Twitter Card (social sharing)

### Schema Markup
Homepage includes ArchitecturalFirm schema with:
- Business name and description
- Contact information
- Address
- Founder details
- Service types
- Professional affiliations

## Content Management

### Updating Content

1. **Page Content**: Edit page files in `app/[page]/page.tsx`
2. **Navigation**: Modify `components/Navbar.tsx`
3. **Footer Links**: Edit `components/Footer.tsx`
4. **Colors**: Update `tailwind.config.ts`
5. **Typography**: Change fonts in `app/layout.tsx`

### Adding New Pages

1. Create directory: `app/new-page/`
2. Add file: `app/new-page/page.tsx`
3. Add to navigation in `Navbar.tsx`
4. Add metadata export

## Performance Optimization

### Implemented Features
- Static export (no server needed)
- Responsive images with Next.js Image
- Lazy loading components
- CSS-based animations (GPU accelerated)
- Minimal JavaScript bundle
- Optimized fonts with display: swap

### Best Practices
- Keep images under 500KB
- Use WebP format when possible
- Lazy load off-screen content
- Minimize animation complexity
- Use CSS transforms for animations

## Browser Compatibility

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android 70+

## Accessibility

### Implemented Features
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Focus visible styles
- Color contrast WCAG AA compliant
- Responsive text sizing
- Alt text for images

## Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag & drop 'out' folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Push 'out' folder to gh-pages branch
```

### Traditional Hosting
```bash
npm run build
# Upload 'out' folder contents via FTP
```

## Troubleshooting

### Images Not Loading
- Check filenames match exactly (case-sensitive)
- Verify images are in `public/images/`
- Use .jpg extension (not .jpeg)

### Fonts Not Loading
- Ensure Google Fonts are accessible
- Check console for font loading errors
- Verify font names in layout.tsx

### Build Errors
- Run `npm install` to ensure dependencies
- Check for TypeScript errors
- Verify all imported components exist

### Styling Issues
- Clear .next cache: `rm -rf .next`
- Rebuild Tailwind: `npm run dev`
- Check for conflicting CSS

## Maintenance

### Regular Updates
- Update dependencies monthly: `npm update`
- Check Next.js updates: `npm outdated`
- Review security: `npm audit`

### Content Updates
- Update project images seasonally
- Refresh testimonials regularly
- Update statistics (projects, years)
- Add new portfolio items

## Support & Documentation

- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/
- TypeScript: https://www.typescriptlang.org/docs/

## File Structure Reference

```
website/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata
│   ├── globals.css             # Global styles, Tailwind
│   ├── page.tsx               # Homepage
│   ├── about/page.tsx         # About page
│   ├── services/page.tsx      # Services page
│   ├── portfolio/page.tsx     # Portfolio page
│   └── contact/page.tsx       # Contact page (client component)
├── components/
│   ├── Navbar.tsx             # Navigation with mobile menu
│   ├── Footer.tsx             # Footer with links
│   ├── CanvasReveal.tsx       # Canvas reveal animation
│   ├── DottedSurface.tsx      # Dotted background
│   ├── AnimatedSection.tsx    # Scroll animations
│   ├── ProjectCard.tsx        # Project showcase
│   └── ServiceCard.tsx        # Service display
├── public/
│   └── images/                # All images go here
├── scripts/
│   └── generate-placeholders.js  # Placeholder generator
├── package.json               # Dependencies
├── next.config.js             # Next.js config (static export)
├── tsconfig.json              # TypeScript config
├── tailwind.config.ts         # Tailwind config (colors)
├── postcss.config.js          # PostCSS config
├── .eslintrc.json            # ESLint config
├── .gitignore                # Git ignore rules
├── README.md                 # Project overview
├── IMAGES_NEEDED.md          # Image requirements
└── IMPLEMENTATION_GUIDE.md   # This file
```

## Customization Checklist

- [ ] Add all required images to `public/images/`
- [ ] Update contact information if needed
- [ ] Review and adjust color scheme
- [ ] Customize homepage content
- [ ] Add actual project data
- [ ] Update meta descriptions
- [ ] Test all navigation links
- [ ] Verify responsive design
- [ ] Test form submission
- [ ] Run production build
- [ ] Deploy to hosting

---

**Built with Next.js 14 | Sage Green Design System | Canvas Reveal & Dotted Surface**
