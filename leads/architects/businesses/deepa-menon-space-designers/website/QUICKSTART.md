# Quick Start Guide

Get your Deepa Menon Space Designers website up and running in minutes.

## Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm package manager

## Installation

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Framer Motion (animations)
- Three.js (3D effects)
- Tailwind CSS
- TypeScript

### Step 2: Start Development Server

```bash
npm run dev
```

The website will be available at [http://localhost:3000](http://localhost:3000)

## Available Commands

```bash
# Development server with hot reload
npm run dev

# Build for production (creates /out directory)
npm run build

# Run production build locally
npm run start

# Lint code
npm run lint
```

## Project Structure Quick Reference

```
website/
├── app/              # Pages (Next.js App Router)
│   ├── page.tsx     # Home page
│   ├── about/       # About page
│   ├── services/    # Services page
│   ├── portfolio/   # Portfolio page
│   └── contact/     # Contact page
├── components/       # React components
│   ├── navbar.tsx   # Navigation
│   ├── footer.tsx   # Footer
│   └── ui/          # UI components
└── lib/             # Utilities
```

## Key Features

### 🎨 Design
- Moss Green (#5a6f52) and Earth Brown (#8b7355) color palette
- Bitter font for headings, Karla for body text
- Three custom animated backgrounds

### 📱 Pages
- **Home**: Hero with animated paths, services, stats
- **About**: Company story, milestones, awards
- **Services**: Detailed service breakdowns
- **Portfolio**: Project showcase with 3D animation
- **Contact**: Form and contact information

### ⚡ Tech Stack
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- Three.js for 3D effects

## Customization

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  moss: {
    DEFAULT: "#5a6f52",  // Change this
    // ... other shades
  }
}
```

### Update Content

Edit page files in `app/`:
- `app/page.tsx` - Home page
- `app/about/page.tsx` - About page
- `app/services/page.tsx` - Services page
- etc.

### Modify Components

Components are in `components/`:
- `navbar.tsx` - Navigation bar
- `footer.tsx` - Site footer
- `ui/` - Reusable UI components

## Building for Production

### Create Static Site

```bash
npm run build
```

This creates an optimized static site in the `/out` directory.

### Deploy

Upload the `/out` directory to any static hosting:

**Vercel** (Recommended):
```bash
npm install -g vercel
vercel
```

**Netlify**:
Drag and drop `/out` folder to Netlify

**GitHub Pages**:
Push `/out` contents to `gh-pages` branch

## Common Issues

### Issue: Port 3000 already in use
**Solution**: Use a different port
```bash
npm run dev -- -p 3001
```

### Issue: Build errors
**Solution**: Clear cache and reinstall
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Issue: Styles not loading
**Solution**: Restart dev server
```bash
# Stop server (Ctrl+C)
npm run dev
```

## Support

For questions or issues:
- Check `README.md` for detailed documentation
- Review `IMPLEMENTATION_REPORT.md` for technical details

## Next Steps

1. ✓ Install dependencies
2. ✓ Run development server
3. 📝 Customize content in `app/` pages
4. 🎨 Adjust colors in `tailwind.config.ts`
5. 🚀 Build and deploy

## Quick Commands Reference

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run start` | Run production build |
| `npm run lint` | Check code quality |

---

**Ready to launch?** Run `npm install && npm run dev` and start customizing!
