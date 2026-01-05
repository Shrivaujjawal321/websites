# Setup Guide - Ritu Gupta Design Workshop Website

## Quick Start

### 1. Install Dependencies

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\ritu-gupta-design-workshop\website"
npm install
```

This will install all required dependencies:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js & React Three Fiber
- Lucide React (icons)

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
```

This creates an optimized static export in the `/out` directory.

### 4. Preview Production Build

After building, you can preview the production build locally:

```bash
npm run start
```

## Project Structure

```
website/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout (fonts, metadata)
│   ├── globals.css        # Global styles
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/
│   ├── Navbar.tsx         # Navigation component
│   ├── Footer.tsx         # Footer component
│   └── ui/                # Reusable UI components
│       ├── canvas-reveal-effect.tsx
│       ├── animated-tooltip.tsx
│       └── animated-grid-pattern.tsx
├── lib/
│   └── utils.ts           # Utility functions (cn)
├── public/                # Static assets
├── .eslintrc.json         # ESLint config
├── .gitignore             # Git ignore rules
├── next.config.js         # Next.js config (static export)
├── package.json           # Dependencies
├── postcss.config.js      # PostCSS config
├── tailwind.config.ts     # Tailwind config (Wenge theme)
└── tsconfig.json          # TypeScript config
```

## Key Features

### 1. Wenge Color Theme
The entire site uses a custom Wenge color palette:
- Primary: `#645452`
- Dark: `#3D3332`
- Light: `#8A7573`

Defined in `tailwind.config.ts`:
```typescript
colors: {
  wenge: {
    DEFAULT: '#645452',
    dark: '#3D3332',
    light: '#8A7573',
  }
}
```

### 2. Typography
- **Headings:** Alegreya (serif) - `font-heading`
- **Body:** Source Sans 3 (sans-serif) - `font-body`

Configured in `app/layout.tsx` with Google Fonts.

### 3. Premium UI Components

#### Canvas Reveal Effect
- Located: `components/ui/canvas-reveal-effect.tsx`
- Used on: Home page service cards, Services page
- Dependencies: Three.js, React Three Fiber
- Features: Interactive particle animations on hover

#### Animated Tooltip
- Located: `components/ui/animated-tooltip.tsx`
- Used on: Home page (team members)
- Dependencies: Framer Motion
- Features: Spring animations with rotation

#### Animated Grid Pattern
- Located: `components/ui/animated-grid-pattern.tsx`
- Used on: All page hero sections
- Dependencies: Framer Motion
- Features: Subtle animated dot pattern

### 4. Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, services, projects, stats, CTA |
| About | `/about` | Story, values, credentials, mission |
| Services | `/services` | 4 services with details, process |
| Portfolio | `/portfolio` | Filterable project gallery (9 projects) |
| Contact | `/contact` | Form, contact info, map |

### 5. Static Export
Configured in `next.config.js`:
```javascript
output: 'export'
```

This allows deployment to any static hosting:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages
- AWS S3 + CloudFront

## Customization

### Changing Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  wenge: {
    DEFAULT: '#YOUR_COLOR',
    dark: '#YOUR_DARK_COLOR',
    light: '#YOUR_LIGHT_COLOR',
  }
}
```

### Changing Fonts
Edit `app/layout.tsx`:
```typescript
import { YourHeadingFont, YourBodyFont } from "next/font/google";
```

### Adding Pages
1. Create new directory in `app/`
2. Add `page.tsx` file
3. Add route to Navbar links

### Modifying Content
- **Business Info:** Update in Footer.tsx and contact/page.tsx
- **Team Members:** Update in page.tsx (teamMembers array)
- **Projects:** Update in portfolio/page.tsx (projects array)
- **Services:** Update in services/page.tsx (services array)

## Development Tips

### TypeScript
All files use TypeScript for type safety. If you see type errors, check:
- Component props are correctly typed
- Import statements are correct
- tsconfig.json paths are set up

### Styling
- Use Tailwind utility classes
- Custom colors: `bg-wenge`, `text-wenge-dark`, etc.
- Custom fonts: `font-heading`, `font-body`
- Use `cn()` utility from `lib/utils.ts` to merge classes

### Animations
- Framer Motion for page/component animations
- Use `initial`, `animate`, `whileInView` props
- Set `viewport={{ once: true }}` to prevent re-animation

### Images
Currently using Unsplash placeholder images. To use custom images:
1. Add images to `/public` directory
2. Update image paths in components
3. Consider using Next.js Image optimization

## Troubleshooting

### Build Errors
```bash
npm run build
```
If errors occur:
1. Check TypeScript errors: `npm run lint`
2. Verify all dependencies: `npm install`
3. Clear cache: `rm -rf .next`

### Styling Issues
1. Restart dev server after Tailwind config changes
2. Check class names are correct
3. Verify Tailwind purge isn't removing classes

### Component Errors
1. Check imports are correct
2. Verify component props
3. Check for missing dependencies

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import in Vercel
3. Deploy automatically

### Netlify
1. Build: `npm run build`
2. Publish directory: `out`
3. Deploy

### Manual Deployment
1. Run `npm run build`
2. Upload `/out` directory to your hosting
3. Configure server to serve index.html for routes

## Performance

- Static export for fast loading
- Image optimization via CDN (Unsplash)
- Code splitting (Next.js automatic)
- Tree shaking (unused code removed)
- CSS purging (Tailwind removes unused styles)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Support

For issues or questions:
- Check this guide first
- Review Next.js 14 documentation
- Check Tailwind CSS docs
- Review component source code

## Next Steps

1. Replace placeholder images with real project photos
2. Update business information if needed
3. Add Google Maps integration for contact page
4. Set up form submission backend
5. Add analytics (Google Analytics, Plausible, etc.)
6. Optimize for SEO (meta tags, sitemap, robots.txt)
7. Test on multiple devices and browsers

---

**Happy building!**
