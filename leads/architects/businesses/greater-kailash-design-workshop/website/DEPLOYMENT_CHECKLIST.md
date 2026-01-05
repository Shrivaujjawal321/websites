# Deployment Checklist

## Pre-Deployment Tasks

### 1. Install Dependencies
- [ ] Run `npm install` to install all required packages
- [ ] Verify no dependency errors
- [ ] Check package versions are compatible

### 2. Content Review
- [ ] Review all page content for accuracy
- [ ] Check business information (phone, email, address)
- [ ] Verify service descriptions
- [ ] Update project portfolio items
- [ ] Confirm awards and credentials are current

### 3. Assets
- [ ] Add company logo to `/public` directory
- [ ] Add project images to `/public` directory
- [ ] Replace placeholder images in portfolio
- [ ] Add favicon.ico to `/public`
- [ ] Add social media preview image (og:image)

### 4. Configuration
- [ ] Update site metadata in `app/layout.tsx`
- [ ] Review and update SEO keywords
- [ ] Configure analytics (Google Analytics, Plausible, etc.)
- [ ] Set up error tracking (Sentry, etc.)

### 5. Contact Form
- [ ] Connect form to email service (EmailJS, SendGrid, Formspree)
- [ ] Test form submission
- [ ] Set up email notifications
- [ ] Configure auto-reply email
- [ ] Add CAPTCHA if needed (Google reCAPTCHA)

### 6. External Integrations
- [ ] Add Google Maps to contact page
- [ ] Link social media accounts
- [ ] Set up Google Search Console
- [ ] Configure sitemap.xml
- [ ] Create robots.txt

### 7. Testing
- [ ] Test all navigation links
- [ ] Verify mobile responsiveness on real devices
- [ ] Test in multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Check all forms work correctly
- [ ] Verify animations perform smoothly
- [ ] Test accessibility with screen reader
- [ ] Check color contrast ratios
- [ ] Validate HTML/CSS
- [ ] Test on slow internet connection

### 8. Performance
- [ ] Run Lighthouse audit
- [ ] Optimize images (compress, correct formats)
- [ ] Check bundle size
- [ ] Enable compression on server
- [ ] Test page load times

### 9. SEO
- [ ] Submit sitemap to Google Search Console
- [ ] Add meta descriptions to all pages
- [ ] Check structured data markup
- [ ] Verify canonical URLs
- [ ] Test social media sharing (Open Graph, Twitter Cards)

## Build Process

### 10. Build for Production
```bash
npm run build
```
- [ ] Build completes without errors
- [ ] Check `out/` directory is created
- [ ] Verify all pages are generated
- [ ] Test static files work correctly

### 11. Final Review
- [ ] Review built site in production mode
- [ ] Check all assets load correctly
- [ ] Verify no console errors
- [ ] Test all functionality one more time

## Deployment

### 12. Choose Deployment Platform
Select one:
- [ ] **Netlify** - Easiest, drag and drop
- [ ] **Vercel** - Optimized for Next.js
- [ ] **GitHub Pages** - Free, simple
- [ ] **AWS S3 + CloudFront** - Scalable, professional
- [ ] **Custom Server** - Full control

### 13. Deploy
- [ ] Upload `out/` directory or connect repository
- [ ] Configure custom domain (if applicable)
- [ ] Set up SSL certificate (HTTPS)
- [ ] Configure redirects (www to non-www or vice versa)
- [ ] Set up CDN (if not included)

### 14. Post-Deployment
- [ ] Test live site thoroughly
- [ ] Verify SSL certificate works
- [ ] Check all external links
- [ ] Test contact form on live site
- [ ] Monitor for errors in first 24 hours
- [ ] Set up uptime monitoring

## Domain & DNS

### 15. Domain Configuration
- [ ] Purchase domain (if needed)
- [ ] Point DNS to hosting provider
- [ ] Configure A/CNAME records
- [ ] Wait for DNS propagation (24-48 hours)
- [ ] Verify domain works with HTTPS

## Marketing & Launch

### 16. Pre-Launch Marketing
- [ ] Prepare social media announcements
- [ ] Create email announcement
- [ ] Update Google Business Profile
- [ ] Update business directories
- [ ] Prepare press release (if applicable)

### 17. Analytics Setup
- [ ] Install Google Analytics
- [ ] Set up conversion tracking
- [ ] Configure goals and events
- [ ] Test tracking is working
- [ ] Set up monthly reporting

### 18. Monitoring
- [ ] Set up uptime monitoring (UptimeRobot, Pingdom)
- [ ] Configure error alerts
- [ ] Set up performance monitoring
- [ ] Monitor traffic and user behavior

## Ongoing Maintenance

### 19. Regular Updates
- [ ] Create content update schedule
- [ ] Plan portfolio updates
- [ ] Schedule dependency updates
- [ ] Plan seasonal promotions

### 20. Backup
- [ ] Set up automated backups
- [ ] Store code in version control (Git)
- [ ] Document any customizations
- [ ] Keep deployment notes

## Contact Information Verification

### 21. Double-Check Contact Details
- [ ] **Phone**: +91-11-37333629 (correct?)
- [ ] **Mobile**: +91-8791243760 (correct?)
- [ ] **Email**: contact@greaterkailashd@hotmail.com (correct?)
- [ ] **Address**: Defence Colony, Delhi NCR (correct?)
- [ ] **Business Hours**: Mon-Fri 10-6, Sat 10-2 (correct?)

## Legal & Compliance

### 22. Legal Requirements
- [ ] Add privacy policy (if collecting data)
- [ ] Add terms of service (if applicable)
- [ ] Add cookie consent (GDPR compliance)
- [ ] Verify accessibility compliance (WCAG AA)
- [ ] Add copyright notice
- [ ] Review professional disclaimers

## Launch!

### 23. Go Live
- [ ] Make final commit
- [ ] Deploy to production
- [ ] Announce on social media
- [ ] Send email to client list
- [ ] Update all business materials with new URL
- [ ] Celebrate! 🎉

---

## Quick Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Test production build locally
npm run start

# Run linter
npm run lint
```

## Support Contacts

- **Technical Issues**: Development team
- **Content Updates**: Marketing team
- **Business Inquiries**: Greater Kailash Design Workshop

---

**Status**: Ready for deployment after completing checklist items

*Last Updated: 2025-11-27*
