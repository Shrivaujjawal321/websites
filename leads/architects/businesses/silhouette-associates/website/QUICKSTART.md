# Silhouette Associates Website - Quick Start Guide

## Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

---

## Build for Production

```bash
npm run build
```

The static site will be generated in the `out/` directory.

---

## Project Overview

**Silhouette Associates** - Modern Next.js 14 architecture website with unique Fern Green theme

### Pages
- **/** - Home (with Vortex animation)
- **/about** - Company info (with Animated Tooltips)
- **/services** - Services overview (with Grid Pattern)
- **/portfolio** - Project gallery (filterable)
- **/contact** - Contact form (with Grid Pattern)

### Key Features
- ✅ Fern Green color theme (#4F7942)
- ✅ Libre Caslon Text + PT Sans fonts
- ✅ 3 unique UI components (Vortex, Grid Pattern, Tooltips)
- ✅ Fully responsive
- ✅ Static export ready
- ✅ TypeScript + Tailwind CSS

---

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React Icons

---

## Business Info
- **Company**: Silhouette Associates
- **Location**: Defence Colony, Delhi NCR
- **Phone**: +91-11-86055812
- **Email**: info@silhouetteassoc.com
- **Specialties**: Healthcare Architecture, Heritage Conservation, Commercial Spaces

---

## File Structure
```
website/
├── app/                 # Pages (Home, About, Services, Portfolio, Contact)
├── components/          # Reusable components (Navbar, Footer)
│   └── ui/             # UI components (Vortex, Grid Pattern, Tooltip)
├── lib/                # Utilities
├── public/             # Static assets
└── Config files        # Next, Tailwind, TypeScript configs
```

---

## Quick Commands

```bash
# Development
npm run dev

# Build
npm run build

# Lint
npm run lint

# Start production server (after build)
npm run start
```

---

## Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  fern: { /* Your shades */ },
  primary: '#4f7942',
}
```

### Modify Animations
- **Vortex**: `components/ui/vortex.tsx`
- **Grid Pattern**: `components/ui/animated-grid-pattern.tsx`
- **Tooltips**: `components/ui/animated-tooltip.tsx`

### Update Content
- **Business Info**: Edit page files in `app/`
- **Contact Details**: `components/Footer.tsx` and `app/contact/page.tsx`
- **Projects**: `app/portfolio/page.tsx`

---

## Support

For detailed documentation, see `IMPLEMENTATION_REPORT.md`

**Need Help?**
- Email: info@silhouetteassoc.com
- Check README.md for full feature list
