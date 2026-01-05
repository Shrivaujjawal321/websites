# Creative Construction Consultants - Next.js Website

A modern, high-performance website for Creative Construction Consultants, built with Next.js 14 and featuring a bold CHARCOAL + CORAL design system.

## Design System

### Color Palette
- **Charcoal**: Primary dark backgrounds (#1a1a1a - #3d3d3d)
- **Coral**: Accent and interactive elements (#ff4d67)
- **Gradients**: Coral-based gradients for emphasis

### Typography
- **Headings**: Cardo (serif) - Bold, elegant, architectural
- **Body**: Fira Sans (sans-serif) - Clean, readable, modern

### Key Components
- **Animated Grid**: Dynamic dot matrix animation for hero sections
- **Pulse Beams**: Horizontal and vertical beam animations
- **Navbar**: Fixed navigation with scroll effect
- **Footer**: Comprehensive footer with contact info and links

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Output**: Static Export (`output: 'export'`)

## Project Structure

```
website/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout with SEO
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── navbar.tsx         # Navigation component
│   ├── footer.tsx         # Footer component
│   └── ui/                # UI components
│       ├── animated-grid.tsx
│       └── pulse-beams.tsx
├── lib/                   # Utilities
│   └── utils.ts           # Helper functions
├── public/                # Static assets
│   └── images/            # Image files
└── [config files]         # Next.js, TypeScript, Tailwind configs
```

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# or
yarn install
```

### Development

```bash
# Run development server
npm run dev

# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

```bash
# Create production build
npm run build

# or
yarn build
```

The static site will be exported to the `out/` directory.

### Deployment

The site is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## Pages

1. **Home** (`/`) - Hero, services overview, statistics, testimonials
2. **About** (`/about/`) - Company story, philosophy, mission, awards
3. **Services** (`/services/`) - Detailed service descriptions and process
4. **Portfolio** (`/portfolio/`) - Project showcase with filtering
5. **Contact** (`/contact/`) - Contact form and information

## Features

- ✅ Fully responsive design
- ✅ Static site generation (SSG)
- ✅ SEO optimized with metadata
- ✅ Smooth animations with Framer Motion
- ✅ Custom UI components
- ✅ Accessibility focused
- ✅ Performance optimized
- ✅ TypeScript for type safety

## SEO & Metadata

Each page includes:
- Custom title and meta description
- Open Graph tags for social sharing
- Twitter Card metadata
- Structured data (JSON-LD) for Google
- Canonical URLs

## Customization

### Colors

Edit `tailwind.config.ts` to modify the color palette:

```typescript
colors: {
  charcoal: { /* ... */ },
  coral: { /* ... */ }
}
```

### Content

Update content directly in the page files under `app/`:
- `app/page.tsx` - Homepage content
- `app/about/page.tsx` - About page content
- `app/services/page.tsx` - Services content
- `app/portfolio/page.tsx` - Portfolio projects
- `app/contact/page.tsx` - Contact information

### Images

Add images to `public/images/`:
- `project-1.jpg` through `project-6.jpg` - Portfolio images
- Additional images as needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized bundle size
- Code splitting
- Image optimization ready
- CSS optimization with Tailwind
- Minimal JavaScript payload

## License

© 2024 Creative Construction Consultants. All rights reserved.

## Contact

For questions or support:
- Email: contact@creativeconstru@yahoo.com
- Phone: +91-9850346433
- Location: Defence Colony, Delhi NCR

---

Built with Next.js 14, TypeScript, and Tailwind CSS
