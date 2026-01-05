# Shweta Jain Architect & Associates - Website

A modern, interactive website for Shweta Jain Architect & Associates built with Next.js 14, featuring cutting-edge UI components and animations.

## Design Highlights

- **Color Theme**: Persian Rose (#FE28A2) - a vibrant bright pink theme
- **Typography**:
  - Headings: Tenor Sans (serif)
  - Body: Catamaran (sans-serif)
- **Special Effects**:
  - Canvas Reveal Effect on service cards
  - Pulse Beams animation on services page
  - Animated Grid Pattern backgrounds
  - Smooth Framer Motion animations throughout

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber (for Canvas Reveal)
- **Icons**: Lucide React

## Features

- 🎨 Modern, bold UI design with Persian Rose color scheme
- ✨ Advanced animations and interactive effects
- 📱 Fully responsive design
- 🚀 Optimized performance with Next.js 14
- 📄 Static site generation for fast loading
- 🎯 SEO optimized

## Pages

1. **Home** - Hero with animated grid pattern, service cards with canvas reveal, stats, testimonials
2. **About** - Company story, values, team leadership, achievements
3. **Services** - Detailed service offerings with pulse beams effect
4. **Portfolio** - Filterable project showcase with category filters
5. **Contact** - Contact form, business information, FAQ section

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Clone or navigate to the project directory:
```bash
cd website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

1. Build the static site:
```bash
npm run build
```

2. The static files will be generated in the `out` directory

3. To preview the production build locally:
```bash
npm start
```

## Project Structure

```
website/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI components
│   │   ├── canvas-reveal-effect.tsx
│   │   ├── pulse-beams.tsx
│   │   └── animated-grid-pattern.tsx
│   ├── Navbar.tsx        # Navigation component
│   └── Footer.tsx        # Footer component
├── lib/                  # Utility functions
│   └── utils.ts          # Helper functions
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration
├── next.config.js        # Next.js configuration
└── package.json          # Dependencies
```

## Color Palette

```javascript
Persian Rose Theme:
- Primary: #FE28A2
- Dark: #C41E7E
- Light: #FF6DC4
- 50: #FFF0F9
- 100: #FFE0F3
- 200: #FFC9EA
- 300: #FFB0E0
- 400: #FF6DC4
- 500: #FE28A2 (DEFAULT)
- 600: #E51D8E
- 700: #C41E7E
- 800: #9B1865
- 900: #6D1148
- 950: #4A0C30
```

## Components

### Canvas Reveal Effect
Interactive card hover effect using WebGL shaders and Three.js

### Pulse Beams
Animated SVG beams with gradient animations for visual interest

### Animated Grid Pattern
Dynamic grid background with animated squares

## Customization

### Changing Colors
Edit `tailwind.config.ts` to modify the Persian Rose color palette:

```typescript
colors: {
  persianrose: {
    DEFAULT: '#FE28A2',
    // ... other shades
  }
}
```

### Updating Content
- Business information: Edit content in respective page files
- Contact details: Update in `components/Footer.tsx` and `app/contact/page.tsx`
- Projects: Modify the `projects` array in `app/portfolio/page.tsx`

## Performance

- Static site generation for optimal performance
- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Optimized animations with Framer Motion

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contact Information

**Shweta Jain Architect & Associates**
- Location: Rajouri Garden, Delhi NCR, India
- Phone: +91-7065140066
- Office: +91-11-90046553
- Email: contact@shwetajainarchi@outlook.com

## License

Copyright © 2025 Shweta Jain Architect & Associates. All rights reserved.

## Deployment

The site is configured for static export. Deploy the `out` folder to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

For deployment:
```bash
npm run build
```

Then upload the contents of the `out` directory to your hosting provider.
