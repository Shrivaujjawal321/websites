# Creative Building Designers - Next.js Website

A modern, professional website for Creative Building Designers, an architectural firm specializing in Industrial Chic design with expertise in Healthcare and Landscape Architecture.

## Design Features

### Color Scheme: Ocean Blue
- Primary: Ocean Blue (#0077cc)
- Secondary: Sand tones for warmth and elegance
- Gradient accents for visual depth

### Typography
- **Headings**: Prata (Elegant serif font)
- **Body**: Nunito Sans (Clean, readable sans-serif)

### UI Components
- **Vortex**: Animated particle effect for hero sections
- **Background Paths**: Flowing SVG paths for dynamic backgrounds
- Framer Motion animations throughout
- Lucide React icons

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **3D Graphics**: Three.js, React Three Fiber
- **TypeScript**: Full type safety

## Project Structure

```
website/
├── app/
│   ├── layout.tsx           # Root layout with fonts
│   ├── globals.css          # Global styles
│   ├── page.tsx             # Home page
│   ├── about/
│   │   └── page.tsx         # About page
│   ├── services/
│   │   └── page.tsx         # Services page
│   ├── portfolio/
│   │   └── page.tsx         # Portfolio page
│   └── contact/
│       └── page.tsx         # Contact page
├── components/
│   ├── Navbar.tsx           # Navigation component
│   ├── Footer.tsx           # Footer component
│   └── ui/
│       ├── vortex.tsx       # Vortex animation component
│       └── background-paths.tsx  # Background paths component
├── lib/
│   └── utils.ts             # Utility functions
├── public/
│   └── images/              # Image assets
└── next.config.js           # Next.js configuration (static export)
```

## Pages

1. **Home** (`/`) - Hero with Vortex effect, services overview, featured projects, stats
2. **About** (`/about`) - Company story, values, design philosophy, team stats
3. **Services** (`/services`) - Detailed service offerings, process overview
4. **Portfolio** (`/portfolio`) - Filterable project gallery with 9 showcase projects
5. **Contact** (`/contact`) - Contact form, office information, map placeholder

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (static export)
npm run build

# Preview production build
npm start
```

## Build Configuration

The project is configured for static export (`output: 'export'` in `next.config.js`), making it suitable for hosting on:
- GitHub Pages
- Netlify
- Vercel
- AWS S3 + CloudFront
- Any static hosting service

## Image Assets

Add the following images to `public/images/`:

### Required Images:
- `hero-bg.jpg` - Main hero background (1920x1080px recommended)
- `about-hero.jpg` - About page hero (1200x800px recommended)
- `project-1.jpg` through `project-6.jpg` - Portfolio projects (1200x800px recommended)

### Image Sources:
You can use high-quality architectural photography from:
- Unsplash (free, high-quality)
- Pexels (free stock photos)
- Your own project photography

## Customization

### Colors
Edit `tailwind.config.ts` to modify the Ocean Blue color scheme:

```typescript
colors: {
  ocean: {
    500: '#0077cc',  // Primary ocean blue
    // ... other shades
  }
}
```

### Typography
Fonts are configured in `app/layout.tsx`:
- Prata for headings
- Nunito Sans for body text

### Content
Update business information in:
- `components/Footer.tsx` - Contact details, social links
- Each page's content sections

## Features

### Interactive Elements
- Smooth scroll navigation
- Animated page transitions
- Hover effects on cards and images
- Mobile-responsive menu
- Filterable portfolio gallery
- Contact form with validation

### Performance
- Static site generation
- Optimized images (Next.js Image component)
- Tree-shaking and code splitting
- CSS optimization with Tailwind

### Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Creative Building Designers. All rights reserved.

## Contact

For support or questions about this website:
- Email: info@creativebuilding.com
- Location: Noida Sector 18, India
