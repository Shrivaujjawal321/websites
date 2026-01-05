# Quick Start Guide

## Get the Website Running in 3 Steps

### Step 1: Install Dependencies
```bash
cd website
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Framer Motion
- Three.js
- Tailwind CSS
- And more...

### Step 2: Start Development Server
```bash
npm run dev
```

The website will be available at: **http://localhost:3000**

### Step 3: Explore the Pages

Open your browser and visit:
- **Home**: http://localhost:3000
- **About**: http://localhost:3000/about
- **Services**: http://localhost:3000/services
- **Portfolio**: http://localhost:3000/portfolio
- **Contact**: http://localhost:3000/contact

## Special Features to Try

### Canvas Reveal Effect
- Go to the **Home page**
- Scroll to the "Our Expertise" section
- **Hover over any service card** - watch the animated dots reveal!

### Pulse Beams
- Go to the **Services page**
- See the animated beams in the hero section
- Persian Rose colored animated paths

### Animated Grid Pattern
- Visible on **hero sections** of all pages
- Subtle animated squares in the background
- Creates depth and visual interest

## Building for Production

When ready to deploy:

```bash
npm run build
```

This creates optimized static files in the `/out` directory.

## Common Issues

### Port 3000 Already in Use?
```bash
# Use a different port
npm run dev -- -p 3001
```

### Missing Dependencies?
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors?
```bash
# Check TypeScript
npm run lint
```

## File Structure Overview

```
website/
├── app/              # All pages (Home, About, Services, etc.)
├── components/       # Reusable components
│   ├── ui/          # Special effect components
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/             # Utility functions
├── public/          # Static assets
└── package.json     # Dependencies
```

## Customization Tips

### Change Colors
Edit `tailwind.config.ts` - look for `persianrose` colors

### Update Content
Edit the page files in `/app` directory:
- `/app/page.tsx` - Home
- `/app/about/page.tsx` - About
- `/app/services/page.tsx` - Services
- etc.

### Add Images
Place in `/public` folder and reference as `/image-name.jpg`

## Need Help?

Check the full **README.md** for detailed documentation!

## Quick Commands Reference

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Preview production build
npm run lint     # Check code quality
```

---

**Enjoy your new website!** 🎉

The Persian Rose theme with Canvas Reveal Effects, Pulse Beams, and Animated Grid Patterns makes this a truly unique architectural portfolio.
