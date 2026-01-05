# Deployment Guide

This Next.js application is configured for static export and can be deployed to various hosting platforms.

## Build for Production

```bash
npm run build
```

This will create an `out` directory with the static export.

## Deployment Options

### 1. Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### 2. Netlify

1. Connect your repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `out`

### 3. GitHub Pages

1. Build the project: `npm run build`
2. Push the `out` directory to the `gh-pages` branch
3. Enable GitHub Pages in repository settings

### 4. Static Hosting (AWS S3, Firebase, etc.)

1. Build the project: `npm run build`
2. Upload the contents of the `out` directory to your hosting service

## Environment Variables

No environment variables are required for this static site.

## Custom Domain

After deployment, configure your custom domain in your hosting platform's settings.

## Performance Optimization

- All images use Next.js Image component with optimization
- Static generation ensures fast load times
- CSS is automatically minified
- JavaScript is bundled and optimized

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test contact form functionality
- [ ] Check responsive design on mobile devices
- [ ] Verify all links work
- [ ] Test animations and UI components
- [ ] Check SEO metadata
- [ ] Test performance with Lighthouse

## Support

For deployment issues, contact: contact@premiumdesignco@gmail.com
