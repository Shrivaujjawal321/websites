# Deployment Guide - Karan Verma Building Designers

## Quick Start Commands

### Install Dependencies
```bash
cd website
npm install
```

### Development Server
```bash
npm run dev
```
Open http://localhost:3000

### Build for Production
```bash
npm run build
```
Output: `out/` directory with static files

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the creator of Next.js and provides the best deployment experience.

**Steps:**
1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow prompts to link your project

**Or deploy via GitHub:**
1. Push code to GitHub repository
2. Go to https://vercel.com
3. Import your GitHub repository
4. Vercel auto-detects Next.js and deploys

### Option 2: Netlify

**Via Netlify CLI:**
1. Install CLI:
```bash
npm install -g netlify-cli
```

2. Build project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --dir=out --prod
```

**Via Netlify Dashboard:**
1. Build locally: `npm run build`
2. Go to https://app.netlify.com
3. Drag & drop the `out/` folder

**Build Settings (if deploying from Git):**
- Build command: `npm run build`
- Publish directory: `out`

### Option 3: GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json scripts:
```json
{
  "scripts": {
    "deploy": "next build && touch out/.nojekyll && gh-pages -d out -t true"
  }
}
```

3. Update next.config.js (if using a repository name):
```javascript
const nextConfig = {
  output: 'export',
  basePath: '/repository-name',
  images: {
    unoptimized: true,
  },
}
```

4. Deploy:
```bash
npm run deploy
```

### Option 4: AWS S3 + CloudFront

1. Build project:
```bash
npm run build
```

2. Upload to S3:
```bash
aws s3 sync out/ s3://your-bucket-name --delete
```

3. Configure S3 bucket for static website hosting

4. (Optional) Set up CloudFront CDN for better performance

### Option 5: Azure Static Web Apps

1. Install Azure CLI

2. Create static web app:
```bash
az staticwebapp create \
  --name karan-verma-building-designers \
  --resource-group your-resource-group \
  --location "centralus"
```

3. Deploy:
```bash
npm run build
az staticwebapp deploy --name karan-verma-building-designers \
  --app-location out
```

### Option 6: Self-Hosted (Any Web Server)

1. Build project:
```bash
npm run build
```

2. Upload `out/` directory contents to your web server

3. Configure web server:

**Nginx example:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/html/out;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }

    # Add trailing slash redirect
    location = /about {
        return 301 /about/;
    }
    location = /services {
        return 301 /services/;
    }
    location = /portfolio {
        return 301 /portfolio/;
    }
    location = /contact {
        return 301 /contact/;
    }
}
```

**Apache example (.htaccess):**
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^([^/]+)/$ $1.html [L]
RewriteRule ^([^/]+)$ /$1/ [R=301,L]
```

## Environment Variables

This project doesn't require environment variables for basic operation.

If you add features that need them (analytics, forms, etc.):

1. Create `.env.local`:
```bash
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

2. Access in code:
```typescript
const gaId = process.env.NEXT_PUBLIC_GA_ID;
```

3. Add to .gitignore (already done)

## Custom Domain Setup

### Vercel
1. Go to project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Netlify
1. Go to "Domain settings"
2. Add custom domain
3. Configure DNS records

### General DNS Setup
Point your domain to hosting provider:

**A Record:**
```
Type: A
Name: @
Value: [IP address from hosting provider]
```

**CNAME Record (for www):**
```
Type: CNAME
Name: www
Value: [domain from hosting provider]
```

## Performance Optimization

The site is already optimized with:
- ✅ Static generation
- ✅ Image optimization configured
- ✅ Font optimization (Next.js font loading)
- ✅ CSS optimization (Tailwind purge)
- ✅ Component code splitting

**Additional optimizations:**
1. Enable CDN on your hosting provider
2. Enable GZIP/Brotli compression
3. Set up caching headers
4. Use a CDN for images (Cloudinary, ImageKit, etc.)

## SSL/HTTPS

Most modern hosting providers (Vercel, Netlify) provide free SSL automatically.

**For self-hosted:**
Use Let's Encrypt (free):
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

## Monitoring

### Vercel Analytics
Enable in Vercel dashboard (free tier available)

### Google Analytics
1. Add to `app/layout.tsx`:
```tsx
import Script from 'next/script'

// Add in layout
<Script src="https://www.googletagmanager.com/gtag/js?id=GA_ID" />
<Script id="google-analytics">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_ID');
  `}
</Script>
```

## Troubleshooting

### Build fails
- Check Node.js version (needs 18+)
- Clear cache: `rm -rf .next out node_modules && npm install`
- Check for TypeScript errors: `npm run lint`

### Images not loading
- Ensure images are in `public/` folder
- Check image paths are correct
- Verify `next.config.js` has `images.unoptimized: true`

### Styles not working
- Check Tailwind config is correct
- Verify `globals.css` is imported in layout
- Clear browser cache

### 404 errors on deployed site
- Ensure trailing slashes in URLs (configured in next.config.js)
- Check server routing configuration
- Verify all files are uploaded to server

## Support

For deployment issues specific to Karan Verma Building Designers:
- Email: contact@karanvermabuild@yahoo.com
- Phone: +91-9993496717

For Next.js deployment help:
- https://nextjs.org/docs/deployment
- https://nextjs.org/docs/pages/building-your-application/deploying/static-exports

## Checklist Before Deployment

- [ ] Run `npm run build` successfully
- [ ] Test all pages locally
- [ ] Verify all links work
- [ ] Check mobile responsiveness
- [ ] Test contact form
- [ ] Verify images load correctly
- [ ] Check SEO meta tags
- [ ] Test in multiple browsers
- [ ] Run Lighthouse audit
- [ ] Set up custom domain (if applicable)
- [ ] Configure SSL/HTTPS
- [ ] Set up analytics (optional)
- [ ] Create backup of production code
