# Quick Start Guide

## Installation & Setup

### 1. Navigate to Project Directory
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\meera-bhatia-planning-studio\website"
```

### 2. Install Dependencies
```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Framer Motion
- Three.js
- Tailwind CSS
- TypeScript
- And more...

### 3. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on localhost:3000 |
| `npm run build` | Build production-ready static site to `out/` folder |
| `npm run start` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## Project Pages

Visit these URLs in development:

- **Home**: http://localhost:3000
- **About**: http://localhost:3000/about
- **Services**: http://localhost:3000/services
- **Portfolio**: http://localhost:3000/portfolio
- **Contact**: http://localhost:3000/contact

## Building for Production

### Generate Static Site
```bash
npm run build
```

This creates an optimized static site in the `out/` directory.

### Deploy Options

#### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

#### Option 2: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=out
```

#### Option 3: Any Static Host
Upload the entire `out/` folder to:
- GitHub Pages
- AWS S3
- Azure Static Web Apps
- Any web server

## Key Features

### Advanced UI Components

1. **Canvas Reveal Effect** (Hero Section)
   - 3D WebGL dot matrix animation
   - Hover-triggered reveal
   - Custom colors: ochre theme

2. **Interactive Icon Cloud** (Services Section)
   - 3D rotating cloud of architectural software icons
   - Auto-rotates with mouse interaction

3. **Animated Grid Pattern** (Portfolio Section)
   - SVG-based animated background
   - Random square animations
   - Radial gradient mask

### Design System

**Colors:**
- Primary: #cc7722 (Ochre)
- Deep: #996515 (Dark Brown)
- Light: #faf6f0 (Cream)

**Fonts:**
- Headings: Gilda Display
- Body: Sarabun

## Customization Tips

### Update Company Info
Edit these files:
- `components/footer.tsx` - Contact details
- `app/layout.tsx` - SEO metadata
- `components/navbar.tsx` - Navigation links

### Modify Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: "#cc7722",
    deep: "#996515",
    light: "#faf6f0",
  },
}
```

### Add Content
- Home: `app/page.tsx`
- About: `app/about/page.tsx`
- Services: `app/services/page.tsx`
- Portfolio: `app/portfolio/page.tsx`
- Contact: `app/contact/page.tsx`

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
# Then restart
npm run dev
```

### Build Errors
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

### TypeScript Errors
The project is configured to ignore TypeScript errors during build. To see them:
```bash
npx tsc --noEmit
```

## Need Help?

Refer to:
- `README.md` - Full documentation
- `IMPLEMENTATION_REPORT.md` - Technical details
- [Next.js Documentation](https://nextjs.org/docs)

## Next Steps

1. ✅ Install dependencies
2. ✅ Run development server
3. ✅ Review all pages
4. ⬜ Replace placeholder images with actual photos
5. ⬜ Update contact form to connect to backend
6. ⬜ Test on mobile devices
7. ⬜ Build and deploy

---

**Project Status**: Ready for Development ✨
