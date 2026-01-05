# Skyline Associates Website - Deployment Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Local Development

1. **Navigate to the project directory:**
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\skyline-associates\website"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

4. **Open in browser:**
```
http://localhost:3000
```

## 📦 Build for Production

### Static Export (Recommended)

The website is configured for static export, which means it can be deployed to any static hosting service.

1. **Build the project:**
```bash
npm run build
```

2. **Output location:**
```
./out/
```

3. **Test the build locally:**
```bash
npx serve out
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
vercel
```

3. **Follow prompts:**
   - Link to existing project or create new
   - Confirm settings
   - Deploy

**Production URL:** `https://skyline-associates.vercel.app`

### Option 2: Netlify

1. **Install Netlify CLI:**
```bash
npm install -g netlify-cli
```

2. **Build the project:**
```bash
npm run build
```

3. **Deploy:**
```bash
netlify deploy --prod --dir=out
```

### Option 3: GitHub Pages

1. **Add homepage to package.json:**
```json
{
  "homepage": "https://username.github.io/skyline-associates"
}
```

2. **Install gh-pages:**
```bash
npm install --save-dev gh-pages
```

3. **Add deploy scripts to package.json:**
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d out"
  }
}
```

4. **Deploy:**
```bash
npm run deploy
```

### Option 4: AWS S3 + CloudFront

1. **Build the project:**
```bash
npm run build
```

2. **Upload to S3:**
```bash
aws s3 sync out/ s3://your-bucket-name --delete
```

3. **Invalidate CloudFront cache:**
```bash
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### Option 5: Firebase Hosting

1. **Install Firebase CLI:**
```bash
npm install -g firebase-tools
```

2. **Login to Firebase:**
```bash
firebase login
```

3. **Initialize Firebase:**
```bash
firebase init hosting
```

4. **Configure firebase.json:**
```json
{
  "hosting": {
    "public": "out",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"]
  }
}
```

5. **Deploy:**
```bash
npm run build
firebase deploy
```

## ⚙️ Environment Configuration

### For Custom Domain

1. **Update next.config.js for custom domain:**
```javascript
const nextConfig = {
  output: 'export',
  basePath: '', // Add custom base path if needed
  images: {
    unoptimized: true,
  },
}
```

2. **Configure DNS:**
   - Add A record or CNAME to your DNS provider
   - Point to hosting provider's servers

### For Subdirectory Deployment

If deploying to a subdirectory (e.g., `https://example.com/skyline`):

```javascript
// next.config.js
const nextConfig = {
  output: 'export',
  basePath: '/skyline',
  images: {
    unoptimized: true,
  },
}
```

## 🔧 Build Optimization

### Before Production Deployment

1. **Update metadata in layout.tsx:**
```typescript
export const metadata: Metadata = {
  title: "Your Custom Title",
  description: "Your custom description",
  keywords: "your, custom, keywords",
};
```

2. **Add Google Analytics (Optional):**
```typescript
// app/layout.tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
```

3. **Add sitemap.xml (Optional):**
Create in `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/about</loc>
    <priority>0.8</priority>
  </url>
  <!-- Add all pages -->
</urlset>
```

4. **Add robots.txt:**
Create in `public/robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://yourdomain.com/sitemap.xml
```

## 📊 Performance Checklist

- [x] Static export enabled
- [x] Images optimized (unoptimized flag for static builds)
- [x] Fonts loaded from Google Fonts with display=swap
- [x] CSS minified via Tailwind
- [x] JavaScript bundled and tree-shaken
- [x] Animation performance capped at 60fps
- [x] Lazy loading for heavy components

## 🔒 Security Checklist

- [ ] Update all sensitive information before deployment
- [ ] Remove any test/development credentials
- [ ] Verify HTTPS is enabled on hosting
- [ ] Add security headers (CSP, X-Frame-Options, etc.)
- [ ] Enable CORS if needed for APIs

## 📱 Pre-Deployment Testing

### Test Checklist

1. **All Pages Load:**
   - [ ] Home (/)
   - [ ] About (/about)
   - [ ] Services (/services)
   - [ ] Portfolio (/portfolio)
   - [ ] Contact (/contact)

2. **Navigation:**
   - [ ] Navbar links work
   - [ ] Footer links work
   - [ ] Mobile menu functions
   - [ ] Active states show correctly

3. **Animations:**
   - [ ] Vortex background renders
   - [ ] Canvas Reveal works on portfolio
   - [ ] Grid patterns animate
   - [ ] Smooth transitions

4. **Forms:**
   - [ ] Contact form validates
   - [ ] Submit button works
   - [ ] Success message displays

5. **Responsive:**
   - [ ] Mobile (320px-767px)
   - [ ] Tablet (768px-1023px)
   - [ ] Desktop (1024px+)

6. **Browser Testing:**
   - [ ] Chrome
   - [ ] Firefox
   - [ ] Safari
   - [ ] Edge

## 🐛 Troubleshooting

### Common Issues

**Issue: Build fails with TypeScript errors**
```bash
# Solution: Check tsconfig.json and fix type errors
npm run build 2>&1 | grep error
```

**Issue: Canvas animations not working**
```bash
# Solution: Ensure Three.js dependencies are installed
npm install three @react-three/fiber @types/three
```

**Issue: Fonts not loading**
```bash
# Solution: Check globals.css has correct Google Fonts import
# Verify internet connection during build
```

**Issue: Images not displaying**
```bash
# Solution: Ensure images are in public/ directory
# Check image paths are absolute (/images/...)
```

## 📞 Support

For deployment issues or questions:
- Email: info@skylineassociat.com
- Phone: +91-11-83216915

## 📝 Post-Deployment

### After Successful Deployment

1. **Test the live site:**
   - Visit all pages
   - Test forms
   - Check mobile responsiveness
   - Verify animations work

2. **SEO Setup:**
   - Submit sitemap to Google Search Console
   - Verify site in Bing Webmaster Tools
   - Add to Google Analytics
   - Set up Google Tag Manager (if needed)

3. **Monitor Performance:**
   - Use Lighthouse for performance audit
   - Check Core Web Vitals
   - Monitor loading times

4. **Set up monitoring:**
   - Uptime monitoring (UptimeRobot, Pingdom)
   - Error tracking (Sentry, LogRocket)
   - Analytics (Google Analytics)

## 🎉 You're Live!

Congratulations! Your Skyline Associates website is now deployed and accessible to the world.

**Next Steps:**
1. Share the URL with stakeholders
2. Test all functionality
3. Monitor analytics
4. Plan content updates

---

**Deployment Status:** Ready for Production ✅
**Framework:** Next.js 14
**Build Type:** Static Export
**Hosting:** Any static host compatible
