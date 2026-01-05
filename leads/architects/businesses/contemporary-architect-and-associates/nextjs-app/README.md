# Contemporary Architect & Associates - Next.js Website

A modern, responsive architecture firm website built with Next.js 14, TypeScript, and Tailwind CSS.

## Design System

### Color Palette
- **Pewter**: Professional metallic gray tones (#8e9194)
- **Silver**: Clean, sophisticated neutrals (#737373)
- **Black**: Bold accent for text and CTAs (#000000)

### Typography
- **Headings**: Abril Fatface (serif, bold, elegant)
- **Body**: Roboto Slab (serif, professional, readable)

### UI Components
- **Vortex**: Dynamic particle animation for hero sections
- **Background Boxes**: Animated grid pattern for headers

## Features

- Static site generation with `output: 'export'`
- Responsive design for all devices
- Smooth animations with Framer Motion
- 5 Complete pages: Home, About, Services, Portfolio, Contact
- Modern navigation with mobile menu
- Professional footer with contact info
- SEO-friendly structure

## Pages

1. **Home** (`/`) - Hero with Vortex, services overview, featured projects, stats, CTA
2. **About** (`/about`) - Company story, values, team, awards
3. **Services** (`/services`) - Detailed service offerings, process, why choose us
4. **Portfolio** (`/portfolio`) - Filterable project gallery with categories
5. **Contact** (`/contact`) - Contact form, info cards, location details

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm start
```

## Project Structure

```
nextjs-app/
├── public/
│   └── images/          # Project images
├── src/
│   ├── app/
│   │   ├── about/       # About page
│   │   ├── services/    # Services page
│   │   ├── portfolio/   # Portfolio page
│   │   ├── contact/     # Contact page
│   │   ├── layout.tsx   # Root layout
│   │   ├── page.tsx     # Home page
│   │   └── globals.css  # Global styles
│   ├── components/
│   │   ├── ui/
│   │   │   ├── vortex.tsx          # Vortex animation component
│   │   │   └── background-boxes.tsx # Background boxes component
│   │   ├── Navbar.tsx   # Navigation component
│   │   └── Footer.tsx   # Footer component
│   └── lib/
│       └── utils.ts     # Utility functions
├── next.config.js       # Next.js configuration
├── tailwind.config.ts   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

## Technologies

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Simplex Noise** - Noise generation for Vortex
- **Lucide React** - Icon library

## Customization

### Colors
Edit `tailwind.config.ts` to modify the color palette:
```typescript
colors: {
  pewter: { ... },
  silver: { ... },
}
```

### Fonts
Update font imports in `src/app/layout.tsx`:
```typescript
import { Abril_Fatface, Roboto_Slab } from "next/font/google";
```

### Content
- Project data: Edit arrays in each page component
- Contact info: Update in `src/components/Footer.tsx` and `src/app/contact/page.tsx`
- Company info: Update in `src/app/about/page.tsx`

## Images

Add your project images to `public/images/`:
- `hero-bg.png` - Homepage hero background
- `about-hero.png` - About page header image
- `project-1.png` to `project-4.png` - Portfolio project images
- `cta-bg.png` - Call-to-action background
- `team-1.jpg` to `team-4.jpg` - Team member photos

## Deployment

This project uses static export (`output: 'export'`), making it deployable to any static hosting service:

- **Vercel**: Connect your repo and deploy
- **Netlify**: Drag and drop the `out` folder
- **GitHub Pages**: Upload the `out` folder contents
- **AWS S3**: Upload to S3 bucket with static hosting

Build command: `npm run build`
Output directory: `out/`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

© 2025 Contemporary Architect & Associates. All rights reserved.
