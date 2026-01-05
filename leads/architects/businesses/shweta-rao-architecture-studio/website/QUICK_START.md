# Quick Start Guide

## Shweta Rao Architecture Studio - Next.js Website

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

---

## Installation & Setup

### 1. Navigate to the project directory
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\shweta-rao-architecture-studio\website"
```

### 2. Install dependencies
```bash
npm install
```

This will install:
- Next.js 14.2.18
- React 18.3.1
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React (icons)
- And all other dependencies

### 3. Run development server
```bash
npm run dev
```

The site will be available at: **http://localhost:3000**

---

## Available Commands

### Development
```bash
npm run dev     # Start development server with hot reload
```

### Production Build
```bash
npm run build   # Build static site in /out directory
```

### Production Preview
```bash
npm run start   # Preview production build locally
```

### Linting
```bash
npm run lint    # Run ESLint to check code quality
```

---

## Project Overview

### Pages Created
1. **Home** - `/` - Hero, stats, services, portfolio preview, team
2. **About** - `/about` - Story, philosophy, mission, awards, credentials
3. **Services** - `/services` - Heritage Conservation & Landscape Architecture
4. **Portfolio** - `/portfolio` - 9 projects with filtering
5. **Contact** - `/contact` - Form, info, map, FAQs

### Design Theme
- **Primary Color**: Hunter Green (#355E3B)
- **Fonts**: Prata (headings) + Asap (body)
- **Animations**: Framer Motion throughout

### Special Components
1. **Background Boxes** - Interactive 3D grid on hero
2. **Animated Tooltips** - Team member hover cards
3. **Animated Grid** - Subtle background patterns

---

## Build & Deploy

### Build for Production
```bash
npm run build
```

This creates a static export in the `out` directory ready for deployment.

### Deploy Options

#### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

#### Option 2: Netlify
1. Run `npm run build`
2. Drag & drop the `out` folder to Netlify

#### Option 3: GitHub Pages
1. Run `npm run build`
2. Push `out` folder to `gh-pages` branch

#### Option 4: Any Static Host
1. Run `npm run build`
2. Upload contents of `out` folder to your hosting

---

## Customization

### Update Content
Edit the page files in `app/`:
- `app/page.tsx` - Home page
- `app/about/page.tsx` - About page
- `app/services/page.tsx` - Services page
- `app/portfolio/page.tsx` - Portfolio page
- `app/contact/page.tsx` - Contact page

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  hunter: {
    DEFAULT: '#355E3B',  // Change primary color
    // ... modify other shades
  },
}
```

### Change Fonts
Edit `app/layout.tsx`:
```typescript
import { YourFont } from "next/font/google";
```

### Update Images
Replace Unsplash URLs with actual project images:
1. Add images to `public/` folder
2. Update image sources in page files
3. Use Next.js Image component for optimization

---

## Development Tips

### Hot Reload
Changes to files automatically refresh the browser during development.

### TypeScript
All files use TypeScript for type safety. VS Code will show type errors.

### Tailwind IntelliSense
Install "Tailwind CSS IntelliSense" VS Code extension for autocomplete.

### Component Structure
```
components/
├── ui/              # Reusable UI components
│   ├── animated-grid.tsx
│   ├── animated-tooltip.tsx
│   └── background-boxes.tsx
├── Footer.tsx       # Site footer
└── Navbar.tsx       # Site navigation
```

---

## Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Clear Build Cache
```bash
# Remove .next directory
rm -rf .next
npm run dev
```

### Dependency Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## Browser Testing

Test in:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

---

## Performance

The site is optimized for:
- Fast loading (static generation)
- Smooth animations (Framer Motion)
- Responsive images (Next.js Image)
- Minimal JavaScript bundle
- SEO friendly

---

## Support

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)

### File References
- `README.md` - Detailed project documentation
- `IMPLEMENTATION_SUMMARY.md` - Complete implementation details

---

## Success Checklist

Before deploying:
- [ ] Test all pages in development
- [ ] Verify responsive design on mobile
- [ ] Check all links work correctly
- [ ] Test contact form functionality
- [ ] Review content for accuracy
- [ ] Build production version successfully
- [ ] Test production build locally
- [ ] Deploy to hosting platform

---

**Ready to launch!** The website is production-ready and optimized for deployment.

**Tech Stack**: Next.js 14 + TypeScript + Tailwind + Framer Motion
**Theme**: Hunter Green Architecture Portfolio
**Status**: Complete ✅
