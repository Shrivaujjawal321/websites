# Deployment Guide

This Next.js application is configured for static export and can be deployed to any static hosting service.

## Building for Production

```bash
# Install dependencies
npm install

# Build the static site
npm run build
```

The build output will be in the `out` directory.

## Deployment Options

### 1. Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### 2. Netlify

1. Create a new site in Netlify
2. Connect your repository
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `out`

### 3. GitHub Pages

```bash
# Build the site
npm run build

# Deploy the 'out' directory to gh-pages branch
```

### 4. Static File Server

Simply upload the contents of the `out` directory to any web server or CDN.

## Environment Variables

This project doesn't require environment variables for basic functionality.

## Pre-deployment Checklist

- [ ] Install all dependencies: `npm install`
- [ ] Test build locally: `npm run build`
- [ ] Verify all pages load correctly
- [ ] Check mobile responsiveness
- [ ] Test all navigation links
- [ ] Verify contact form (requires backend integration)
- [ ] Update meta tags if needed
- [ ] Add Google Analytics (optional)
- [ ] Set up form submission backend (optional)

## Post-deployment

1. Test all pages in production
2. Verify animations work correctly
3. Check page load performance
4. Test on multiple devices/browsers
5. Submit sitemap to search engines
6. Set up monitoring/analytics

## Performance Tips

- Images are loaded from Unsplash CDN
- Static export ensures fast loading
- Animations use CSS and Framer Motion (optimized)
- Tailwind CSS is purged in production build

## Contact Form Integration

The contact form currently doesn't submit data. To make it functional, you can:

1. **Use Formspree or FormSubmit**
   - Add `action="https://formspree.io/f/YOUR_FORM_ID"` to the form

2. **Use Netlify Forms**
   - Add `netlify` and `name="contact"` attributes to form

3. **Build Custom API**
   - Create API route in Next.js
   - Use services like SendGrid, Mailgun, or AWS SES

## Support

For technical issues, refer to:
- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/
