# Quick Start Guide - Neha Verma Architecture Studio

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation & Setup

### 1. Install Dependencies

```bash
cd website
npm install
```

This will install all required packages:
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

The website will be available at: **http://localhost:3000**

### 3. Build for Production

```bash
npm run build
```

This creates a static export in the `/out` directory, ready for deployment.

## Project Structure

```
website/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── navbar.tsx        # Navigation
│   ├── footer.tsx        # Footer
│   └── ui/               # UI components
├── lib/                   # Utilities
└── public/               # Static assets
```

## Key Features

### Homepage
- Interactive Canvas Reveal hero section
- Featured projects grid
- Services overview
- Why choose us section
- Client testimonials

### About
- Company story and history
- Design philosophy
- Mission & vision
- Milestones timeline
- Credentials & awards

### Services
- Background Boxes hero effect
- Landscape Architecture details
- Educational Spaces details
- Process overview
- Project statistics

### Portfolio
- Animated Grid Pattern hero
- 8 project showcases
- Project statistics
- Category breakdown

### Contact
- Contact form with validation
- Office information
- Business hours
- FAQ section

## Customization

### Colors
Edit `tailwind.config.ts` to modify the pewter/steel color palette:

```typescript
colors: {
  pewter: {
    DEFAULT: '#899499',
    // ... other shades
  },
  steel: {
    DEFAULT: '#71797e',
    // ... other shades
  },
}
```

### Typography
Fonts are configured in `app/layout.tsx`:
- Headings: Domine (serif)
- Body: Open Sans (sans-serif)

### Content
Update content directly in the page files:
- `app/page.tsx` - Homepage
- `app/about/page.tsx` - About page
- `app/services/page.tsx` - Services
- `app/portfolio/page.tsx` - Portfolio
- `app/contact/page.tsx` - Contact

### Images
Replace Unsplash URLs with your own images:
- Maintain aspect ratios for consistency
- Use optimized formats (WebP, JPEG)
- Recommended sizes: 800x600 for projects, 1920x1080 for heroes

## Deployment

### Static Export (Recommended)

The site is configured for static export. After building:

```bash
npm run build
```

Deploy the `/out` directory to:
- **Netlify**: Drag & drop the `out` folder
- **Vercel**: Connect GitHub repo or upload `out` folder
- **GitHub Pages**: Copy `out` contents to `gh-pages` branch
- **Any Static Host**: Upload `out` folder contents

### Environment Variables

None required for current implementation.

### Domain Setup

Update the sitemap URL in `public/robots.txt` with your domain:

```
Sitemap: https://yourdomain.com/sitemap.xml
```

## Troubleshooting

### Canvas Reveal not showing
- Ensure Three.js and @react-three/fiber are installed
- Check browser console for WebGL errors
- Verify browser supports WebGL 2.0

### Build errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be 18+)

### Styling issues
- Ensure Tailwind is processing correctly
- Check `tailwind.config.ts` paths include all component directories
- Verify `globals.css` imports Tailwind directives

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile: iOS Safari 14+, Chrome Android 90+

## Performance Tips

1. **Images**: Use CDN for image hosting (Cloudinary, ImgIx)
2. **Fonts**: Already optimized with `next/font`
3. **Analytics**: Add Google Analytics or similar
4. **Monitoring**: Use Vercel Analytics or Lighthouse CI

## Support

For questions or issues:
- Check `IMPLEMENTATION_REPORT.md` for detailed documentation
- Review Next.js 14 documentation: https://nextjs.org/docs
- Tailwind CSS docs: https://tailwindcss.com/docs

## License

Copyright © 2024 Neha Verma Architecture Studio. All rights reserved.
