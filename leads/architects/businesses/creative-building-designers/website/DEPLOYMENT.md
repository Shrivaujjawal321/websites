# Deployment Guide

This Next.js website is configured for static export and can be deployed to various hosting platforms.

## Prerequisites

1. Install dependencies:
```bash
npm install
```

2. Add images to `public/images/` directory (see `public/images/README.md`)

3. Test the build locally:
```bash
npm run build
```

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest option for Next.js projects:

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel will auto-detect Next.js and deploy

**Custom Domain:**
- Add your domain in Vercel dashboard under Settings → Domains

### Option 2: Netlify

1. Push code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `out`

**Custom Domain:**
- Go to Site Settings → Domain Management

### Option 3: GitHub Pages

1. Update `next.config.js` with your base path:
```javascript
const nextConfig = {
  output: 'export',
  basePath: '/your-repo-name',
  images: {
    unoptimized: true,
  },
}
```

2. Build and export:
```bash
npm run build
```

3. Deploy the `out` folder to GitHub Pages:
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add deploy script to package.json
"scripts": {
  "deploy": "gh-pages -d out"
}

# Deploy
npm run deploy
```

### Option 4: AWS S3 + CloudFront

1. Build the project:
```bash
npm run build
```

2. Create S3 bucket:
   - Enable static website hosting
   - Upload contents of `out` folder

3. Create CloudFront distribution:
   - Origin: Your S3 bucket
   - Default root object: `index.html`
   - Custom error pages: 404 → index.html

4. Update DNS to point to CloudFront distribution

### Option 5: Traditional Web Hosting (cPanel)

1. Build the project:
```bash
npm run build
```

2. Upload contents of `out` folder to `public_html` via FTP/SFTP

3. Ensure `.htaccess` is configured for proper routing:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
```

## Environment Variables

If you add environment variables in the future:

1. Create `.env.local` file (don't commit)
2. Add variables with `NEXT_PUBLIC_` prefix for client-side access
3. Configure in hosting platform's environment settings

Example:
```
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_key_here
```

## Post-Deployment Checklist

- [ ] All images loading correctly
- [ ] Navigation working on all pages
- [ ] Contact form (add backend if needed)
- [ ] Mobile responsiveness tested
- [ ] Browser compatibility verified
- [ ] SEO meta tags present
- [ ] Google Analytics added (optional)
- [ ] Custom domain configured
- [ ] SSL certificate active (HTTPS)
- [ ] Performance tested (Lighthouse score)

## Performance Optimization

### Before Deployment:

1. **Optimize Images:**
```bash
# Use tools like:
# - TinyPNG (https://tinypng.com)
# - Squoosh (https://squoosh.app)
# Target: <500KB per image
```

2. **Analyze Bundle Size:**
```bash
npm run build
# Check output for large bundles
```

3. **Test Performance:**
- Use Chrome DevTools Lighthouse
- Target: 90+ performance score

### After Deployment:

1. **Enable Compression** (if self-hosting)
   - Gzip/Brotli compression
   - Configure in server settings

2. **Set Cache Headers**
   - Static assets: 1 year
   - HTML: No cache or short cache

3. **CDN Integration**
   - Use CloudFlare (free tier available)
   - Or hosting provider's CDN

## Monitoring

### Free Tools:
- **Google Analytics** - Track visitors
- **Google Search Console** - Monitor SEO
- **Hotjar** - User behavior analytics (optional)

### Uptime Monitoring:
- UptimeRobot (free)
- Pingdom (free tier)

## Troubleshooting

### Build Fails:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Images Not Loading:
- Check image paths (use `/images/...` not `./images/...`)
- Verify images are in `public/images/`
- Check file names match exactly (case-sensitive)

### 404 Errors:
- Ensure hosting supports SPA routing
- Configure `.htaccess` or server redirects
- Check `basePath` in `next.config.js`

## Support

For deployment issues:
- Next.js Docs: https://nextjs.org/docs/deployment
- Hosting platform documentation
- GitHub Issues for this project

## Update Workflow

1. Make changes locally
2. Test with `npm run dev`
3. Build with `npm run build`
4. Commit and push to GitHub
5. Hosting platform auto-deploys (if configured)

Or manually:
```bash
npm run build
# Upload 'out' folder to hosting
```

---

**Ready to deploy?** Choose your preferred platform above and follow the steps!
