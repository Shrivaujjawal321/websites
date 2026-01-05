# Sanjay Malhotra Urban Designers - Implementation Guide

## Project Overview

This is a modern, fully-featured Next.js 14 website for Sanjay Malhotra Urban Designers, featuring:

- **Palatinate Blue Color Scheme**: Bold royal blue (#273BE2) as the primary brand color
- **Custom Typography**: Philosopher for headings, Exo 2 for body text
- **Advanced UI Components**: Background Boxes, Vortex, and Pulse Beams animations
- **Fully Responsive Design**: Mobile-first approach with seamless desktop experience
- **Static Site Generation**: Optimized for performance with `output: 'export'`

## Installation & Setup

### 1. Install Dependencies

```bash
cd website
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### 3. Build for Production

```bash
npm run build
```

This will generate a static site in the `out` directory.

## Project Structure

```
website/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Home page with Vortex
│   ├── globals.css          # Global styles
│   ├── about/
│   │   └── page.tsx         # About page with Background Boxes
│   ├── services/
│   │   └── page.tsx         # Services page
│   ├── portfolio/
│   │   └── page.tsx         # Portfolio page with Pulse Beams
│   ├── contact/
│   │   └── page.tsx         # Contact page with form
│   └── not-found.tsx        # Custom 404 page
├── components/
│   ├── ui/                  # Advanced UI components
│   │   ├── background-boxes.tsx
│   │   ├── vortex.tsx
│   │   └── pulse-beams.tsx
│   ├── Navbar.tsx           # Navigation component
│   └── Footer.tsx           # Footer component
├── lib/
│   └── utils.ts             # Utility functions (cn)
├── public/                  # Static assets
└── Configuration files
```

## Features by Page

### Home Page (/)
- **Vortex Animation Hero**: Full-screen particle animation with blue hue
- **Feature Cards**: Four key value propositions
- **Statistics Section**: Project metrics and achievements
- **CTA Section**: Call-to-action for project inquiries

### About Page (/about)
- **Background Boxes Hero**: Animated grid background in palatinate colors
- **Company Story**: Narrative and statistics
- **Mission & Vision**: Core values and direction
- **Team Section**: Key team members

### Services Page (/services)
- **Service Grid**: Six comprehensive service offerings
- **Process Timeline**: Four-step methodology
- **Why Choose Us**: Key differentiators
- **CTA Card**: Contact encouragement

### Portfolio Page (/portfolio)
- **Pulse Beams Hero**: Animated connection beams in palatinate blue
- **Project Grid**: Six featured projects with details
- **Impact Statistics**: Quantified achievements
- **Client Testimonials**: Social proof

### Contact Page (/contact)
- **Contact Form**: Full-featured with validation
- **Contact Information**: Multiple contact methods
- **Social Media Links**: Professional networks
- **FAQ Section**: Common questions answered

## Customization Guide

### Colors

The palatinate blue theme is defined in `tailwind.config.ts`:

```typescript
palatinate: {
  DEFAULT: '#273BE2',
  dark: '#1A2899',
  light: '#5C6EF0',
  // ... additional shades
}
```

To change colors, update these values and they'll propagate throughout the site.

### Typography

Fonts are loaded in `app/layout.tsx`:

```typescript
const philosopher = Philosopher({ weight: ['400', '700'], ... });
const exo2 = Exo_2({ weight: ['300', '400', '500', '600', '700'], ... });
```

### UI Components

#### Background Boxes
Used on About page. Customize in `components/ui/background-boxes.tsx`:
- Grid size: rows/cols arrays
- Colors: update the colors array with palatinate variants
- Border styles: border classes in the component

#### Vortex
Used on Home page. Customize via props:
- `particleCount`: Number of particles (default: 500)
- `baseHue`: Base color hue (235 for palatinate blue)
- `rangeY`: Vertical range of particles (800)
- `backgroundColor`: Canvas background

#### Pulse Beams
Used on Portfolio page. Customize:
- `beams`: Array of SVG paths and animations
- `gradientColors`: Start, middle, end colors
- Timing: Adjust transition durations in beam configs

### Content Updates

All content is hardcoded in the page files. To update:

1. **Business Information**: Update in respective page files
2. **Contact Details**: Update in `components/Footer.tsx` and `app/contact/page.tsx`
3. **Projects**: Update the projects array in `app/portfolio/page.tsx`
4. **Services**: Update the services array in `app/services/page.tsx`

## Performance Optimizations

- **Static Generation**: All pages are pre-rendered at build time
- **Font Optimization**: Google Fonts loaded via next/font
- **Image Optimization**: Disabled for static export (use optimized images)
- **Code Splitting**: Automatic via Next.js
- **CSS Optimization**: Tailwind CSS purges unused styles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the 'out' directory
```

### Static Hosting
Upload the contents of the `out` directory to any static hosting service.

## Accessibility

- Semantic HTML throughout
- ARIA labels where needed
- Keyboard navigation support
- Color contrast meets WCAG AA standards
- Responsive font sizes
- Focus indicators on interactive elements

## Maintenance

### Regular Updates
- Update dependencies monthly: `npm update`
- Check for Next.js updates: `npm outdated`
- Test all features after updates

### Content Updates
- Keep project portfolio current
- Update testimonials regularly
- Refresh statistics and achievements
- Maintain contact information accuracy

## Support

For issues or questions:
- Review this implementation guide
- Check Next.js 14 documentation
- Review Tailwind CSS documentation
- Check Framer Motion docs for animation issues

## License

This website is proprietary software created for Sanjay Malhotra Urban Designers.
