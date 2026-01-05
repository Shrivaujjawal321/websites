# Deployment Guide

This Next.js 14 application is configured for static site generation with `output: 'export'`.

## Build Process

1. Install dependencies:
```bash
npm install
```

2. Build the static site:
```bash
npm run build
```

This will generate a static site in the `out/` directory.

## Deployment Options

### Option 1: Netlify

1. Connect your Git repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `out`
4. Deploy

### Option 2: Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Option 3: GitHub Pages

1. Build the project: `npm run build`
2. Push the `out/` directory to your `gh-pages` branch
3. Enable GitHub Pages in repository settings

### Option 4: Traditional Web Hosting

1. Build the project: `npm run build`
2. Upload the contents of the `out/` directory to your web server
3. Configure your server to serve `index.html` for routes

## Important Notes

- All routes are pre-rendered at build time
- No server-side rendering or API routes
- Images are optimized but unoptimized for static export
- All links use Next.js Link component for client-side navigation
- The site is fully SEO-friendly with proper meta tags

## Environment Variables

This project doesn't require environment variables for basic functionality.

## Performance Optimization

The site includes:
- Optimized images in WebP format
- CSS modules for scoped styling
- Lazy loading for images
- Minimal JavaScript bundle
- Google Fonts optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test navigation between pages
- [ ] Check responsive design on mobile devices
- [ ] Verify images load properly
- [ ] Test contact form functionality
- [ ] Check SEO meta tags
- [ ] Test performance with Lighthouse
- [ ] Verify HTTPS is enabled
