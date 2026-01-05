# Deployment Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Images
Place the following images in `public/images/`:
- **project-1.jpg** to **project-8.jpg** (Portfolio projects)
- **service-1.jpg** to **service-3.jpg** (Service pages)
- **about-hero.jpg** (About page hero)

### 3. Development
```bash
npm run dev
```
Visit: http://localhost:3000

### 4. Build
```bash
npm run build
```
Output: `out/` directory (static HTML/CSS/JS)

## Deployment Options

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow prompts to complete deployment

**Benefits:**
- Automatic deployments from Git
- Global CDN
- Free SSL
- Zero configuration

### Option 2: Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the site:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod --dir=out
```

**Configuration:** Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "out"
```

### Option 3: GitHub Pages

1. Update `next.config.js` with base path:
```js
const nextConfig = {
  output: 'export',
  basePath: '/your-repo-name',
  images: {
    unoptimized: true,
  },
}
```

2. Build:
```bash
npm run build
```

3. Deploy `out/` folder to `gh-pages` branch

### Option 4: AWS S3 + CloudFront

1. Build the site:
```bash
npm run build
```

2. Create S3 bucket with static website hosting enabled

3. Upload `out/` contents to S3:
```bash
aws s3 sync out/ s3://your-bucket-name --delete
```

4. Create CloudFront distribution pointing to S3 bucket

5. Configure custom domain (optional)

### Option 5: Traditional Hosting (cPanel, etc.)

1. Build:
```bash
npm run build
```

2. Upload contents of `out/` directory to server via FTP/SFTP

3. Point domain to uploaded directory

## Pre-Deployment Checklist

- [ ] All images added to `public/images/`
- [ ] Test all pages locally (`npm run dev`)
- [ ] Build succeeds without errors (`npm run build`)
- [ ] Update contact information if needed
- [ ] Test contact form functionality
- [ ] Verify all links work
- [ ] Test on mobile devices
- [ ] Check page load performance
- [ ] Update meta tags for SEO
- [ ] Add Google Analytics (optional)

## Post-Deployment

### Performance Optimization

1. **Image Optimization:**
   - Use WebP format where possible
   - Compress images (TinyPNG, ImageOptim)
   - Ensure images < 500KB each

2. **CDN:**
   - Serve static assets through CDN
   - Enable caching headers

3. **Analytics:**
   Add Google Analytics to `src/app/layout.tsx`:
   ```tsx
   <Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" />
   <Script id="google-analytics">
     {`
       window.dataLayer = window.dataLayer || [];
       function gtag(){dataLayer.push(arguments);}
       gtag('js', new Date());
       gtag('config', 'GA_MEASUREMENT_ID');
     `}
   </Script>
   ```

### SEO Checklist

- [ ] Submit sitemap to Google Search Console
- [ ] Verify meta descriptions on all pages
- [ ] Check Open Graph tags
- [ ] Test structured data
- [ ] Verify canonical URLs
- [ ] Check robots.txt
- [ ] Submit to Bing Webmaster Tools

### Monitoring

- Set up uptime monitoring (UptimeRobot, Pingdom)
- Configure error tracking (Sentry)
- Monitor Core Web Vitals (PageSpeed Insights)

## Troubleshooting

### Build Errors

**Problem:** TypeScript errors during build
```bash
npm run build
```

**Solution:** Check `tsconfig.json` and fix type errors

### Missing Images

**Problem:** Images not loading in production

**Solution:**
- Verify images are in `public/images/`
- Check image paths are relative (`/images/...`)
- Ensure `unoptimized: true` in `next.config.js`

### 404 on Page Refresh

**Problem:** Getting 404 when refreshing non-home pages

**Solution:**
- For static hosting, configure server to handle SPA routing
- Or ensure trailing slashes enabled (`trailingSlash: true`)

## Environment Variables

If you need environment variables:

1. Create `.env.local`:
```
NEXT_PUBLIC_CONTACT_EMAIL=info@contemporarycon.com
NEXT_PUBLIC_FORM_ENDPOINT=your-form-endpoint
```

2. Access in code:
```tsx
process.env.NEXT_PUBLIC_CONTACT_EMAIL
```

## Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS

### CloudFlare (Recommended)
1. Add site to CloudFlare
2. Update nameservers
3. Enable proxy (orange cloud)
4. Configure SSL/TLS to "Full"

## Support

For deployment issues:
- Check [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- Review hosting provider documentation
- Contact hosting support

## Updates

To update the site:

1. Make changes locally
2. Test with `npm run dev`
3. Build and verify: `npm run build`
4. Deploy using your chosen method
5. Clear CDN cache if applicable

## Security

- Keep dependencies updated: `npm audit fix`
- Use HTTPS (provided by most hosts)
- Configure security headers
- Enable rate limiting on contact form
- Add CAPTCHA to prevent spam

## Backup

Regular backups recommended:
- Git repository (already versioned)
- Database (if using backend)
- Uploaded images
- Configuration files
