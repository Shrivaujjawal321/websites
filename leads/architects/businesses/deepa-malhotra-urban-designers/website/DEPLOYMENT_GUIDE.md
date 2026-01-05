# Deployment Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages listed in `package.json`.

### 2. Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
```

This creates an optimized static export in the `out/` directory.

## Deployment Options

### Option 1: Vercel (Recommended)

1. Push code to GitHub/GitLab/Bitbucket
2. Import project to Vercel
3. Vercel automatically detects Next.js
4. Deploy with one click

**Custom Domain:**
- Add custom domain in Vercel dashboard
- Update DNS records as instructed

### Option 2: Netlify

1. Connect repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `out`
4. Deploy

### Option 3: GitHub Pages

1. Build the site: `npm run build`
2. Push `out/` directory to gh-pages branch
3. Enable GitHub Pages in repository settings

### Option 4: Traditional Web Hosting

1. Build the site: `npm run build`
2. Upload contents of `out/` directory via FTP/SFTP
3. Configure web server to serve static files

## Environment Variables

Currently, no environment variables are required. If you add backend integration:

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_CONTACT_EMAIL=info@deepamalhotraur.com
```

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Verify navigation works
- [ ] Test contact form submission
- [ ] Check responsive design on mobile/tablet
- [ ] Verify all animations work smoothly
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Check page load speed
- [ ] Verify SEO metadata
- [ ] Set up analytics (Google Analytics, etc.)
- [ ] Configure custom domain
- [ ] Enable HTTPS/SSL
- [ ] Set up form submission handling (if needed)

## Performance Optimization

The site is already optimized with:
- Static export for fast loading
- Image optimization
- Code splitting
- Minification
- Tree shaking

### Further Optimizations

1. **Add CDN**: Use Cloudflare or similar
2. **Compress Assets**: Enable gzip/brotli
3. **Lazy Loading**: Images already optimized with next/image
4. **Caching Headers**: Configure on your hosting provider

## Troubleshooting

### Build Errors

**Issue**: npm install fails
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

**Issue**: Build fails
```bash
# Check for TypeScript errors
npm run lint
```

### Runtime Errors

**Issue**: 3D components not rendering
- Ensure WebGL is supported in browser
- Check browser console for errors

**Issue**: Animations not working
- Verify framer-motion is installed
- Check for JavaScript errors in console

## Maintenance

### Regular Updates

```bash
# Update dependencies
npm update

# Check for security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

### Content Updates

1. **Projects**: Edit `app/portfolio/page.tsx`
2. **Services**: Edit `app/services/page.tsx`
3. **Contact Info**: Edit `components/footer.tsx` and `app/contact/page.tsx`
4. **About**: Edit `app/about/page.tsx`

## Support

For issues or questions:
- Check README.md
- Review PROJECT_SUMMARY.md
- Contact development team

## Security

- Keep dependencies updated
- Use HTTPS only
- Implement rate limiting on contact form
- Add reCAPTCHA if spam becomes an issue
- Regular security audits

## Backup

Recommended backup strategy:
1. Daily automated backups of repository
2. Export production data regularly
3. Keep previous versions for rollback

## Monitoring

Set up monitoring for:
- Uptime (UptimeRobot, Pingdom)
- Performance (Google PageSpeed Insights)
- Analytics (Google Analytics)
- Error tracking (Sentry, if needed)

## License

© 2025 Deepa Malhotra Urban Designers. All rights reserved.
