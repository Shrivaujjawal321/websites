# Nikhil Malhotra Urban Designers - Website

A modern, luxury-themed website for Nikhil Malhotra Urban Designers, an award-winning architecture firm specializing in Hospitality Design and Heritage Conservation.

## Design Theme

**Tiffany Blue Luxury Theme**
- Primary Color: `#0ABAB5` (Tiffany Blue)
- Dark Accent: `#087B78`
- Light Accent: `#8FE5E2`
- Typography: Libre Baskerville (headings) + Rubik (body)

## Features

### UI Components
- **Background Paths**: Animated SVG paths creating flowing visual effects
- **Vortex**: Particle-based dynamic background animation
- **Animated Grid**: Grid pattern with animated dots

### Pages
1. **Home** - Hero section with Background Paths, services overview, featured projects, stats
2. **About** - Company story, values, credentials, location
3. **Services** - Detailed service pages with Vortex background, process breakdown
4. **Portfolio** - Filterable project showcase (Hospitality Design, Heritage Conservation)
5. **Contact** - Contact form, office information, map placeholder

### Technical Features
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- Responsive design (mobile-first)
- Static site generation (`output: 'export'`)
- SEO optimized

## Business Information

**Nikhil Malhotra Urban Designers**
- Location: Green Park, Delhi NCR, India
- Experience: 15 years
- Projects Completed: 89+
- Team Size: 3 professionals
- Specializations: Hospitality Design, Heritage Conservation

**Contact**
- Phone: +91-11-95985986, +91-8883206681
- Email: contact@nikhilmalhotrau@rediffmail.com
- Hours: Mon-Fri 10AM-6PM, Sat 10AM-2PM

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
website/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── animated-grid.tsx
│   │   ├── background-paths.tsx
│   │   ├── button.tsx
│   │   └── vortex.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── images/
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Color Palette

```css
Primary: #0ABAB5 (Tiffany Blue)
Primary Dark: #087B78
Primary Light: #8FE5E2
Background: #FFFFFF
Text: #1F2937
```

## Typography

- **Headings**: Libre Baskerville (serif)
- **Body**: Rubik (sans-serif)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Static site generation for optimal performance
- Lazy loading of components
- Optimized animations with Framer Motion
- Responsive images

## Deployment

The site is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

```bash
npm run build
# Output will be in the 'out' directory
```

## License

© 2025 Nikhil Malhotra Urban Designers. All rights reserved.
