# Deployment Guide

## Creative Architecture Studio - Next.js Website

This guide will help you deploy the Creative Architecture Studio website built with Next.js 14.

---

## Pre-Deployment Checklist

### 1. Add Images
Before deployment, add high-quality architectural images to `/public/images/`:
- `project-1.jpg` through `project-8.jpg`
- See `/public/images/README.md` for specifications

You can move images from the old `/assets/images/` directory or download new ones from Unsplash/Pexels.

### 2. Install Dependencies
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\creative-architecture-studio\website"
npm install
```

### 3. Test Locally
```bash
npm run dev
```
Open http://localhost:3000 and verify all pages work correctly.

### 4. Build for Production
```bash
npm run build
```
This generates a static site in the `/out` directory.

---

## Deployment Options

### Option 1: Netlify (Recommended)

1. **Install Netlify CLI** (if not already installed):
```bash
npm install -g netlify-cli
```

2. **Deploy**:
```bash
netlify deploy --dir=out --prod
```

3. **Configure** (if needed):
   - Site name: `creative-architecture-studio`
   - Build command: `npm run build`
   - Publish directory: `out`

### Option 2: Vercel

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Deploy**:
```bash
vercel --prod
```

3. **Configure**:
   - Framework preset: Next.js
   - Build command: `npm run build`
   - Output directory: `out`

### Option 3: GitHub Pages

1. **Add to `next.config.js`**:
```javascript
const nextConfig = {
  output: 'export',
  basePath: '/creative-architecture-studio', // Your repo name
  images: {
    unoptimized: true,
  },
}
```

2. **Build**:
```bash
npm run build
```

3. **Deploy**:
```bash
# Add a .nojekyll file
touch out/.nojekyll

# Push the out directory to gh-pages branch
git subtree push --prefix out origin gh-pages
```

### Option 4: Traditional Web Hosting (cPanel, etc.)

1. **Build the site**:
```bash
npm run build
```

2. **Upload the `/out` directory** to your web hosting via FTP/SFTP:
   - Upload all files from `/out` to your `public_html` or `www` directory
   - Ensure `.htaccess` is configured for clean URLs (if needed)

3. **Sample .htaccess** (for Apache servers):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Option 5: AWS S3 + CloudFront

1. **Build**:
```bash
npm run build
```

2. **Create S3 Bucket** and enable static website hosting

3. **Upload `/out` contents** to S3 bucket

4. **Configure CloudFront** for HTTPS and CDN

5. **Set up custom domain** in Route 53 (optional)

---

## Post-Deployment

### 1. Update DNS
Point your domain to your hosting provider:
- **A Record**: Point to hosting IP
- **CNAME**: Point to hosting domain

### 2. Enable HTTPS
Most modern hosting providers offer free SSL certificates via Let's Encrypt.

### 3. Test All Pages
- Home: `/`
- About: `/about/`
- Services: `/services/`
- Portfolio: `/portfolio/`
- Contact: `/contact/`

### 4. Performance Optimization
- Enable CDN (CloudFlare, CloudFront)
- Enable compression (Gzip/Brotli)
- Set proper cache headers

---

## Updating the Site

### Making Content Changes

1. **Edit the source files** in `/app/` directory
2. **Test locally**: `npm run dev`
3. **Build**: `npm run build`
4. **Redeploy** using your chosen method

### Quick Updates Without Rebuild

For minor text changes, you can directly edit the built HTML files in `/out`, but this is NOT recommended for version control.

---

## Environment Variables (if needed)

Create a `.env.local` file for any API keys or secrets:
```
NEXT_PUBLIC_SITE_URL=https://creativearchite.com
CONTACT_FORM_EMAIL=info@creativearchite.com
```

---

## Troubleshooting

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Clear cache: `rm -rf .next out`
- Rebuild: `npm run build`

### Images Not Loading
- Verify images exist in `/public/images/`
- Check image paths in code (should be `/images/project-1.jpg`)
- Ensure `images.unoptimized: true` in `next.config.js`

### 404 Errors on Page Refresh
- Configure your hosting for client-side routing
- Add `.htaccess` for Apache servers
- Configure redirects/rewrites in Netlify/Vercel

---

## Clean Up Old Files (Optional)

The project contains old HTML files from the previous version. Once you've confirmed the Next.js version works, you can remove:
- `index.html`
- `about.html`
- `contact.html`
- `portfolio.html`
- `services.html`
- `/css/` directory
- `/js/` directory
- `/assets/` directory (after moving images)

---

## Support

For deployment issues:
1. Check the hosting provider's documentation
2. Verify `next.config.js` settings
3. Check browser console for errors
4. Review build logs for warnings

---

## Quick Deploy Commands

```bash
# Development
npm run dev

# Build
npm run build

# Test production build locally
npx serve out

# Deploy to Netlify
netlify deploy --dir=out --prod

# Deploy to Vercel
vercel --prod
```

---

**Built with Next.js 14 | Configured for Static Export | Ready for Production**
