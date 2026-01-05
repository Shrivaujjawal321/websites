# Deployment Guide

This guide covers deploying your Sanjay Rao Design Associates website to various hosting platforms.

## Prerequisites

Before deploying, ensure you have:
- Built the project: `npm run build`
- Tested the build locally: `npm start`
- All environment variables configured (if any)

## Option 1: Vercel (Recommended for Next.js)

### Method A: Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts and your site will be live!

### Method B: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

**Configuration**: Vercel automatically handles Next.js configuration.

---

## Option 2: Netlify

### Method A: Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --dir=out --prod
```

### Method B: Netlify UI

1. Build the project:
```bash
npm run build
```

2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `out` folder
4. Your site is live!

### Method C: GitHub Integration

1. Push code to GitHub
2. Connect repository to Netlify
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `out`
4. Deploy!

---

## Option 3: GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json` scripts:
```json
"scripts": {
  "deploy": "next build && touch out/.nojekyll && gh-pages -d out -t true"
}
```

3. Deploy:
```bash
npm run deploy
```

4. Configure GitHub Pages:
   - Go to repository Settings > Pages
   - Source: gh-pages branch
   - Your site will be at: `https://yourusername.github.io/repository-name`

**Note**: You may need to update the `basePath` in `next.config.js` if deploying to a subdirectory.

---

## Option 4: AWS S3 + CloudFront

1. Build the project:
```bash
npm run build
```

2. Create S3 bucket and enable static website hosting

3. Upload `out` folder contents to S3:
```bash
aws s3 sync out/ s3://your-bucket-name --delete
```

4. Create CloudFront distribution pointing to S3 bucket

5. Configure custom domain (optional)

---

## Option 5: Azure Static Web Apps

1. Install Azure Static Web Apps CLI:
```bash
npm install -g @azure/static-web-apps-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
swa deploy ./out
```

---

## Option 6: DigitalOcean App Platform

1. Push code to GitHub
2. Create new app in DigitalOcean
3. Connect GitHub repository
4. Configure:
   - Build Command: `npm run build`
   - Output Directory: `out`
5. Deploy!

---

## Custom Domain Configuration

### Vercel
1. Go to Project Settings > Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records (usually CNAME or A record)

### GitHub Pages
1. Add CNAME file to `public` folder with your domain
2. Update DNS to point to GitHub Pages IP

---

## Environment Variables (if needed)

If you add environment variables later:

### Vercel
```bash
vercel env add
```

### Netlify
Add in Netlify dashboard under Site Settings > Environment Variables

### Local .env.local
Create `.env.local` file:
```
NEXT_PUBLIC_API_URL=your-api-url
```

---

## Performance Optimization

After deployment, test your site:

1. **PageSpeed Insights**: https://pagespeed.web.dev/
2. **Lighthouse**: Built into Chrome DevTools
3. **GTmetrix**: https://gtmetrix.com/

### Optimization Checklist
- ✅ Images are optimized
- ✅ Fonts are preloaded
- ✅ CSS is minified
- ✅ JavaScript is minified
- ✅ HTTPS is enabled
- ✅ Gzip compression enabled
- ✅ Browser caching configured

---

## Continuous Deployment

Set up automatic deployments when you push to GitHub:

### Vercel
- Automatically deploys on every push to main branch
- Preview deployments for pull requests

### Netlify
- Configure branch deploy in Site Settings
- Automatic builds on push

---

## Monitoring

After deployment, monitor:
- **Uptime**: Use UptimeRobot or Pingdom
- **Analytics**: Add Google Analytics or Plausible
- **Error Tracking**: Consider Sentry for error monitoring

---

## Troubleshooting

### Build Fails
1. Check Node.js version (should be 18.x or higher)
2. Delete `node_modules` and `.next` folders
3. Run `npm install` again
4. Try `npm run build` locally

### Images Not Loading
- Ensure images are in `public` folder
- Check image paths (should start with `/`)
- Verify `next.config.js` has `images.unoptimized: true`

### 404 Errors
- Ensure all pages are in `app` directory
- Check file naming (should be `page.tsx`)
- Verify routing structure

### Animations Not Working
- Check if Framer Motion is installed
- Verify Three.js dependencies are included
- Check browser console for errors

---

## Post-Deployment Checklist

After deploying, verify:
- ✅ All pages load correctly
- ✅ Navigation works
- ✅ Forms submit (if backend is configured)
- ✅ Images display properly
- ✅ Animations work smoothly
- ✅ Mobile responsive
- ✅ Cross-browser compatible
- ✅ SSL certificate active (HTTPS)
- ✅ Custom domain configured (if applicable)
- ✅ Analytics tracking (if configured)

---

## Support

For deployment issues:
- Check [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- Contact hosting provider support
- Email: info@sanjayraodesign.com

---

## Quick Deploy Commands

```bash
# Build the project
npm run build

# Test production build locally
npm start

# Deploy to Vercel
vercel --prod

# Deploy to Netlify
netlify deploy --prod

# Deploy to GitHub Pages
npm run deploy
```

---

**Choose the hosting platform that best fits your needs and budget. Vercel and Netlify offer generous free tiers perfect for portfolio sites!**
