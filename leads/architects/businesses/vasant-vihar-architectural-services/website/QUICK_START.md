# Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js & React Three Fiber
- All other dependencies

### 2. Run Development Server
```bash
npm run dev
```

The site will be available at: **http://localhost:3000**

### 3. Build for Production
```bash
npm run build
```

This creates a static export in the `out/` directory.

### 4. Preview Production Build
```bash
npm run start
```

## Project Pages

- **Home**: `/` - Hero with Canvas Reveal Effect on services
- **About**: `/about` - Company story and credentials
- **Services**: `/services` - Services with Vortex hero effect
- **Portfolio**: `/portfolio` - Project showcase
- **Contact**: `/contact` - Contact form with Animated Grid

## Design Theme

### Colors (BOLE Palette)
- Primary: `#79443B` (BOLE)
- Terracotta: `#C9685C`
- Clay: `#D4A59A`

Use in Tailwind: `bg-bole-600`, `text-terracotta`, `border-clay-200`, etc.

### Fonts
- Headings: `font-cardo`
- Body: `font-fira` (default)

## Key Features

1. **Canvas Reveal Effect** (Home page)
   - Interactive hover cards
   - 3D shader effects
   - BOLE color theme

2. **Vortex Background** (Services page)
   - Particle animation
   - Custom colors matching brand

3. **Animated Grid** (Contact page)
   - Subtle background animation
   - Hover effects

## Customization

### Update Business Info
Edit these components:
- `components/navbar.tsx` - Navigation
- `components/footer.tsx` - Footer contact info
- `app/page.tsx` - Homepage content
- All page files for content updates

### Modify Colors
Edit `tailwind.config.ts` to adjust the BOLE color palette.

### Change Fonts
Edit `app/layout.tsx` to import different Google Fonts.

## Deployment

The site is configured for static export. Deploy the `out/` folder to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## Troubleshooting

### Build errors?
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### TypeScript errors?
Check `tsconfig.json` and ensure all dependencies are installed.

### Styling issues?
Verify Tailwind CSS is processing correctly in `postcss.config.js`.

## Support

For questions about the architecture or business:
- Email: info@vasantvihararch.com
- Phone: +91-11-78642888
- Location: Janakpuri, Delhi NCR
