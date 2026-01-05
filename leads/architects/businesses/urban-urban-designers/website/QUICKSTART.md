# Urban Urban Designers - Quick Start Guide

## Installation

```bash
# Navigate to the project directory
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\urban-urban-designers\website"

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Build for Production

```bash
# Build the static site
npm run build

# The output will be in the 'out' directory
# Ready to deploy to any static hosting service
```

## Project Structure

```
urban-urban-designers/
├── app/                    # Next.js 14 app directory
│   ├── page.tsx           # Home page (Vortex hero)
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio gallery
│   ├── contact/           # Contact form
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # Advanced UI components
│   │   ├── canvas-reveal-effect.tsx
│   │   ├── vortex.tsx
│   │   └── animated-tooltip.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/                   # Utilities
├── public/               # Static assets
└── Config files          # Next.js, TypeScript, Tailwind
```

## Key Features

### 🎨 Design
- **Pacific Blue Theme** (#1CA9C9)
- **Cinzel** headings + **Raleway** body
- Grain texture overlays
- Animated gradients
- Glass morphism effects

### ⚡ Advanced Components
- **Vortex**: Particle animation background (500 particles)
- **Canvas Reveal**: Three.js shader effects
- **Animated Tooltips**: Team member showcase

### 📱 Pages
1. **Home** - Hero with Vortex, stats, services, team
2. **About** - Story, credentials, values
3. **Services** - 3 detailed services with features
4. **Portfolio** - Filterable project gallery (9 projects)
5. **Contact** - Form, map, contact info

## Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS (Custom theme)
- Framer Motion
- Three.js + React Three Fiber
- Simplex Noise

## Development Commands

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
After running `npm run build`, deploy the `out/` directory to:
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## Performance

- Static site generation
- Image optimization
- Code splitting
- GPU-accelerated animations
- 60 FPS particle effects

## Customization

### Colors
Edit `tailwind.config.ts` to change the Pacific Blue theme:
```typescript
colors: {
  pacific: {
    500: '#1CA9C9', // Change this
    // ...
  }
}
```

### Fonts
Edit `app/globals.css` to change fonts:
```css
@import url('https://fonts.googleapis.com/...');
```

### Content
- Business info: `components/Footer.tsx`
- Services: `app/services/page.tsx`
- Projects: `app/portfolio/page.tsx`
- Team: `app/page.tsx` (teamMembers array)

## Support

For questions or issues:
- Check `README.md` for detailed documentation
- Review `IMPLEMENTATION_REPORT.md` for technical details
- Contact: contact@urbanurbandesig@yahoo.com

## License

© 2025 Urban Urban Designers. All rights reserved.

---

**Built with**: Next.js 14 | React 18 | TypeScript | Tailwind CSS
**Design**: Pacific Blue Theme | Cinzel + Raleway Typography
**Effects**: Vortex | Canvas Reveal | Animated Tooltips
