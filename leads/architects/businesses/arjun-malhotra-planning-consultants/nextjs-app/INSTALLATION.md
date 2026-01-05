# Installation & Deployment Guide

## Quick Start

### 1. Install Dependencies

```bash
cd nextjs-app
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

This will generate a static site in the `out` directory.

## Project Structure

```
nextjs-app/
├── public/
│   └── images/              # All images
│       ├── hero-bg.png
│       ├── about-hero.png
│       ├── project-1.png
│       ├── project-2.png
│       ├── project-3.png
│       └── project-4.png
├── src/
│   ├── app/                 # Next.js 14 App Router
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   ├── globals.css      # Global styles
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── portfolio/
│   │   │   └── page.tsx
│   │   └── contact/
│   │       └── page.tsx
│   ├── components/
│   │   ├── Navigation.tsx   # Main navigation
│   │   ├── Footer.tsx       # Footer component
│   │   └── ui/              # UI components
│   │       ├── background-paths.tsx
│   │       └── animated-grid-pattern.tsx
│   └── lib/
│       └── utils.ts         # Utility functions
├── package.json
├── next.config.js           # Next.js config with static export
├── tailwind.config.ts       # Tailwind config
├── tsconfig.json            # TypeScript config
└── README.md
```

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Netlify

1. Run `npm run build`
2. Upload the `out` directory to Netlify
3. Configure redirects if needed

### GitHub Pages

1. Run `npm run build`
2. Push the `out` directory to gh-pages branch
3. Enable GitHub Pages in repository settings

### Any Static Host

Simply upload the contents of the `out` directory after running `npm run build`.

## Customization

### Colors

Edit `tailwind.config.ts` to modify the fuchsia/magenta color scheme:

```typescript
colors: {
  fuchsia: { /* custom shades */ },
  magenta: { /* custom shades */ },
}
```

### Typography

Fonts are configured in `src/app/layout.tsx`:
- Display: Playfair Display
- Body: Montserrat

### Content

Update content directly in the page files:
- Home: `src/app/page.tsx`
- About: `src/app/about/page.tsx`
- Services: `src/app/services/page.tsx`
- Portfolio: `src/app/portfolio/page.tsx`
- Contact: `src/app/contact/page.tsx`

## Environment Variables

No environment variables required for basic functionality.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

The site is optimized for performance with:
- Static generation (SSG)
- Image optimization
- Code splitting
- CSS optimization
- Minimal JavaScript

## Troubleshooting

### Build Errors

If you encounter build errors, try:
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Image Issues

Ensure all images are in `public/images/` directory and paths in components start with `/images/`.

## Support

For issues or questions about the codebase, refer to:
- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/

## License

© 2025 Arjun Malhotra Planning Consultants. All rights reserved.
