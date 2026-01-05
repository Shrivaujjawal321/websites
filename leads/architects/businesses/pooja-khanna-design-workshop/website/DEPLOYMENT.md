# Deployment Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the site.

3. **Build for Production**
   ```bash
   npm run build
   ```
   The static site will be generated in the `/out` directory.

## Deployment Options

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy
4. Your site will be live with a free `.vercel.app` domain

### Option 2: Netlify

1. Build the project: `npm run build`
2. Drag and drop the `/out` folder to [Netlify Drop](https://app.netlify.com/drop)
3. Or connect your GitHub repository in Netlify

### Option 3: GitHub Pages

1. Build the project: `npm run build`
2. The `/out` folder contains your static site
3. Push the `/out` folder to a `gh-pages` branch
4. Enable GitHub Pages in repository settings

### Option 4: Traditional Hosting (cPanel, etc.)

1. Build the project: `npm run build`
2. Upload the contents of the `/out` directory to your web server
3. Ensure `.htaccess` or equivalent is configured for SPA routing

## Environment Variables

This project doesn't require environment variables for basic functionality.

For future additions (analytics, forms, etc.), create a `.env.local` file:

```env
# Example
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_GA_ID=your-analytics-id
```

## Build Output

The static export creates an `/out` directory with:
- All HTML files for each page
- Optimized JavaScript bundles
- CSS files
- Static assets from `/public`

## Performance Tips

- Images in `/public/assets/images` should be optimized
- Consider using WebP format for better compression
- Enable CDN for static assets
- Use compression (gzip/brotli) on your server

## Custom Domain

After deployment, configure your custom domain:

1. **Vercel/Netlify**: Add domain in dashboard
2. **Update DNS**: Point A/CNAME records to your hosting provider
3. **SSL**: Will be automatically provided by most platforms

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Verify navigation works
- [ ] Check responsive design on mobile
- [ ] Test contact form submission
- [ ] Verify all images load
- [ ] Test animations and interactions
- [ ] Check SEO meta tags
- [ ] Verify Google Fonts load correctly

## Troubleshooting

### Build Errors

If you encounter build errors:
1. Clear cache: `rm -rf .next`
2. Delete node_modules: `rm -rf node_modules`
3. Reinstall: `npm install`
4. Rebuild: `npm run build`

### 404 Errors on Routes

Ensure your hosting supports SPA routing or configure redirects:

**Vercel** (automatic)
**Netlify**: Add `_redirects` file:
```
/*    /index.html   200
```

### Images Not Loading

Verify that images are in `/public/assets/images/` and referenced correctly in code.

## Support

For issues or questions, contact the development team.
