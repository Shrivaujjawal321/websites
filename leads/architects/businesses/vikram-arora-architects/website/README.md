# Vikram Arora Architects - Next.js 14 Website

A modern, art-driven Next.js 14 website for Vikram Arora Architects, featuring sophisticated FELDGRAU color palette and advanced UI animations.

## Design Overview

### Color Scheme
- **Primary**: FELDGRAU (#4D5D53) - A sophisticated gray-green military palette
- **Typography**:
  - Headings: DM Serif Display
  - Body: DM Sans
- **Design Philosophy**: Bold, art-driven design with strong visual identity

### UI Components Used
1. **Vortex** - Particle-based animated background for hero sections
2. **Background Boxes** - Interactive grid animation for content sections
3. **Pulse Beams** - Animated SVG beams for emphasis sections

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/
│       ├── vortex.tsx      # Vortex animation
│       ├── background-boxes.tsx
│       ├── pulse-beams.tsx
│       └── button.tsx      # Button component
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── next.config.js          # Next.js config with static export
├── tailwind.config.ts      # Tailwind config with FELDGRAU colors
├── tsconfig.json           # TypeScript config
├── postcss.config.js       # PostCSS config
└── package.json            # Dependencies
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animations
- **simplex-noise** - Noise generation for Vortex
- **Three.js & @react-three/fiber** - 3D graphics (if needed)
- **Radix UI** - Accessible UI primitives
- **Lucide React** - Icons

## Features

### Homepage
- Vortex animated hero section
- Services overview with Background Boxes
- Why Choose Us section with Pulse Beams
- Responsive design
- Smooth animations

### About Page
- Company story and philosophy
- Design principles showcase
- Mission and vision statements
- Milestones timeline
- Professional credentials

### Services Page
- Detailed service descriptions
- Process workflow
- Project statistics
- Approach methodology

### Portfolio Page
- Project grid with categories
- Project details (location, year, area)
- Category filters
- Statistics dashboard

### Contact Page
- Contact form with validation
- Contact information display
- FAQ section
- Social media links
- Business hours

## Getting Started

### Install Dependencies
```bash
npm install
```

### Development
```bash
npm run dev
```

Visit `http://localhost:3000`

### Build for Production
```bash
npm run build
```

This creates a static export in the `out` directory.

### Preview Production Build
```bash
npm run start
```

## Configuration

### Static Export
The site is configured for static export via `output: 'export'` in `next.config.js`. This makes it suitable for hosting on:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

### Fonts
- DM Serif Display (400) - Display font
- DM Sans (400, 500, 700) - Body font

Both fonts are loaded via Next.js Google Fonts with `display: swap` for optimal performance.

### Color Palette

```javascript
feldgrau: {
  DEFAULT: "#4D5D53",
  50: "#C5CCC7",
  100: "#B9C1BB",
  200: "#A1ACA4",
  300: "#89968C",
  400: "#6D7A71",
  500: "#4D5D53",
  600: "#3A473F",
  700: "#27302B",
  800: "#141A17",
  900: "#010302",
}
```

## Business Information

- **Name**: Vikram Arora Architects
- **Location**: Paschim Vihar, Delhi NCR
- **Experience**: 18 years
- **Projects**: 119+ completed
- **Total Area**: 410,236 sq.ft
- **Team**: 15 professionals
- **Specializations**:
  - Hospitality Design
  - Educational Spaces
  - Sustainable Architecture
  - Healthcare Architecture

## Contact Information

- **Phone**: +91-8854313804
- **Office**: +91-11-94503919
- **Email**: contact@vikramaroraarch@yahoo.com
- **Registration**: Council of Architecture - CA/46933/2000
- **Certification**: IGBC Certified

## Performance Optimizations

- Static site generation
- Image optimization disabled for static export
- Font display swap
- CSS purging via Tailwind
- Component lazy loading
- Optimized animations with Framer Motion

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved - Vikram Arora Architects 2024

## Notes

This website follows the design principles outlined in the system message:
- No generic startup aesthetic
- Strong visual identity with FELDGRAU palette
- Purposeful animations that enhance storytelling
- Accessible design (WCAG AA compliant)
- Art-driven UI with personality
- DM Serif Display and DM Sans for distinctive typography
- Layered backgrounds with depth
