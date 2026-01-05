# Deployment Guide

## Pre-Deployment Checklist

- [x] All pages created (Home, About, Services, Portfolio, Contact)
- [x] Responsive design implemented
- [x] Navigation working correctly
- [x] Contact form functional
- [x] Images optimized (using Unsplash placeholders)
- [x] SEO metadata configured
- [x] Custom fonts loaded (Antic Didone, Poppins)
- [x] Color scheme applied (Rifle Green)
- [x] Animations working smoothly
- [x] Static export configured

## Build Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Test Development Build
```bash
npm run dev
```
Visit http://localhost:3000 and verify all pages work correctly.

### 3. Create Production Build
```bash
npm run build
```

This generates static files in the `out/` directory.

### 4. Test Production Build Locally
```bash
npx serve out
```

## Deployment Options

### Option 1: Vercel (Recommended for Next.js)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
1. Connect your Git repository
2. Build command: `npm run build`
3. Publish directory: `out`

### Option 3: GitHub Pages
1. Push code to GitHub
2. Enable GitHub Pages in repository settings
3. Set source to `gh-pages` branch
4. Deploy `out/` directory to `gh-pages` branch

### Option 4: Traditional Web Hosting
1. Build the project: `npm run build`
2. Upload the entire `out/` directory to your web server
3. Configure server to serve static files

## Environment Configuration

Create `.env.local` file if needed:
```env
# Add any environment variables here
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## Post-Deployment Tasks

1. **Verify all pages load correctly**
   - Home page
   - About page
   - Services page
   - Portfolio page
   - Contact page

2. **Test navigation**
   - All menu links work
   - Mobile menu functions
   - Footer links work

3. **Check responsive design**
   - Mobile view
   - Tablet view
   - Desktop view

4. **Test forms**
   - Contact form submission
   - Form validation

5. **Verify animations**
   - Background boxes on home
   - Animated tooltips on about
   - Page transitions
   - Scroll animations

6. **SEO verification**
   - Meta tags present
   - Open Graph tags
   - Sitemap (if needed)

7. **Performance check**
   - PageSpeed Insights
   - Lighthouse audit
   - Load time optimization

## Custom Domain Setup

### With Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### With Netlify
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS records

## SSL Certificate

Most modern hosting platforms provide free SSL certificates automatically. Ensure HTTPS is enabled.

## Monitoring

Consider setting up:
- Google Analytics
- Google Search Console
- Error tracking (Sentry, etc.)
- Uptime monitoring

## Maintenance

Regular tasks:
- Update dependencies: `npm update`
- Security audits: `npm audit`
- Content updates via repository
- Monitor performance metrics

## Troubleshooting

### Build Fails
- Check Node.js version (v18 or later recommended)
- Clear cache: `rm -rf .next node_modules && npm install`
- Check for TypeScript errors

### Images Not Loading
- Verify image URLs are accessible
- Check Next.js Image optimization settings
- Ensure `unoptimized: true` is set for static export

### Animations Not Working
- Verify Framer Motion is installed
- Check browser console for errors
- Test in different browsers

## Support

For technical support or questions:
- Review [README.md](./README.md)
- Check [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md)
- Consult Next.js documentation: https://nextjs.org/docs

---

**Ready for Deployment**: Yes ✅

All files are properly configured for static export and deployment to any hosting platform.
