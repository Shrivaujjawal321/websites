# Deployment Guide - Vaastu Architects Website

## Quick Deploy to Vercel (Recommended)

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit: Vaastu Architects Next.js website"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

Your site will be live in minutes!

## Deploy to Netlify

1. Build the static site:
```bash
npm run build
```

2. Go to [netlify.com](https://netlify.com) and sign in
3. Drag and drop the `out` folder to Netlify
4. Your site is now live!

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=out
```

## Deploy to GitHub Pages

1. Add to `package.json` scripts:
```json
"deploy": "next build && touch out/.nojekyll && git add out -f && git commit -m 'Deploy' && git subtree push --prefix out origin gh-pages"
```

2. Run:
```bash
npm run deploy
```

3. Enable GitHub Pages in your repo settings, select `gh-pages` branch

## Environment Variables

No environment variables are required for this static site. All configuration is in:
- `next.config.js` - Next.js configuration
- `tailwind.config.ts` - Tailwind CSS theme
- `tsconfig.json` - TypeScript configuration

## Custom Domain Setup

### On Vercel:
1. Go to Project Settings > Domains
2. Add your custom domain
3. Update DNS records as instructed

### On Netlify:
1. Go to Site Settings > Domain Management
2. Add custom domain
3. Update DNS records

## Build Optimization

The site is already optimized with:
- Static export (`output: 'export'`)
- Image optimization disabled for static export
- Tree-shaking and code splitting
- Minified CSS and JavaScript

## Performance Tips

1. **Images**: All images use Unsplash URLs. For production, download and optimize images locally
2. **Fonts**: Google Fonts are loaded with `display: 'swap'` for better performance
3. **Bundle Size**: Check with `npm run build` - current build is optimized

## Monitoring

After deployment, monitor:
- Core Web Vitals (Vercel Analytics or Netlify Analytics)
- Page load times
- Error tracking (Sentry, LogRocket, etc.)

## SSL/HTTPS

Both Vercel and Netlify provide automatic SSL certificates. Your site will be HTTPS by default.

## Updates and Maintenance

To update the site:
1. Make changes locally
2. Test with `npm run dev`
3. Build with `npm run build`
4. Push to GitHub (auto-deploys on Vercel/Netlify)
