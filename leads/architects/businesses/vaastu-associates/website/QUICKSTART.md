# Quick Start Guide - Vaastu Associates Website

## Installation & Setup

### 1. Install Dependencies

Open terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js & React Three Fiber
- Lucide Icons
- And more...

### 2. Run Development Server

```bash
npm run dev
```

The site will be available at: **http://localhost:3000**

### 3. Build for Production

```bash
npm run build
```

This creates an optimized static build in the `out/` directory.

### 4. Preview Production Build

```bash
npm start
```

## Available Scripts

- `npm run dev` - Start development server (with hot reload)
- `npm run build` - Create production build
- `npm start` - Preview production build
- `npm run lint` - Run ESLint checks

## Project Structure Quick Reference

```
app/
├── page.tsx           → Home (Background Paths hero)
├── about/page.tsx     → About page
├── services/page.tsx  → Services (Canvas Reveal)
├── portfolio/page.tsx → Portfolio showcase
└── contact/page.tsx   → Contact (Animated Tooltips)

components/
├── ui/                → Advanced UI components
├── navbar.tsx         → Navigation
└── footer.tsx         → Footer
```

## Key Features to Test

### Home Page
- Animated Background Paths in hero
- Smooth scroll animations
- Stats section
- Responsive layout

### Services Page
- Hover over service cards to see Canvas Reveal Effect
- 3D shader animations
- Jungle Green color integration

### Contact Page
- Hover over team avatars for Animated Tooltips
- Contact form
- Team showcase

## Design Theme

**Colors:**
- Primary: #29AB87 (Jungle Green)
- Dark: #1D7A60
- Light: #5FCFAC

**Fonts:**
- Headings: Libre Baskerville
- Body: Rubik

## Troubleshooting

### Port Already in Use
If port 3000 is busy:
```bash
npm run dev -- -p 3001
```

### Clear Cache
```bash
rm -rf .next
npm run dev
```

### TypeScript Errors
```bash
npm run lint
```

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import to Vercel
3. Deploy automatically

### Netlify
1. Run `npm run build`
2. Deploy `out/` directory

### GitHub Pages
1. Run `npm run build`
2. Deploy `out/` directory to gh-pages branch

## Need Help?

Check the full README.md for detailed information.

Contact: info@vaastuassociate.com
