# Deployment Checklist

## Pre-Deployment Steps

### 1. Installation & Testing
- [ ] Navigate to project directory
- [ ] Run `npm install` to install all dependencies
- [ ] Run `npm run dev` to start development server
- [ ] Test all pages:
  - [ ] Home page (http://localhost:3000)
  - [ ] About page (http://localhost:3000/about)
  - [ ] Services page (http://localhost:3000/services)
  - [ ] Portfolio page (http://localhost:3000/portfolio)
  - [ ] Contact page (http://localhost:3000/contact)

### 2. Content Verification
- [ ] Verify business name: "Rohit Patel Design Consultancy"
- [ ] Check contact information:
  - [ ] Phone: +91-11-89195152
  - [ ] Mobile: +91-99553-49318
  - [ ] Email: contact@rohitpateldesig@yahoo.com
  - [ ] Address: Karol Bagh, Delhi NCR
- [ ] Review service descriptions
- [ ] Check portfolio project details
- [ ] Verify business hours

### 3. Visual Quality Check
- [ ] All animations work smoothly
- [ ] Images load correctly
- [ ] Colors match Tyrian Purple theme (#66023C)
- [ ] Fonts load correctly (Cormorant & Raleway)
- [ ] Navbar is fixed and functional
- [ ] Footer displays correctly
- [ ] Mobile menu works properly

### 4. Responsive Design Testing
Test on different screen sizes:
- [ ] Mobile (320px - 767px)
- [ ] Tablet (768px - 1023px)
- [ ] Desktop (1024px+)
- [ ] Large screens (1920px+)

Test on different devices:
- [ ] iPhone
- [ ] Android phone
- [ ] iPad
- [ ] Desktop/Laptop

### 5. Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### 6. Performance Check
- [ ] Run `npm run build` successfully
- [ ] Check build output for errors
- [ ] Verify `out/` directory is created
- [ ] Check bundle size (should be reasonable)

### 7. Links & Navigation
- [ ] All internal links work
- [ ] Navigation menu links work
- [ ] Footer links work
- [ ] "Get Started" buttons link correctly
- [ ] Phone links (tel:) work
- [ ] Email links (mailto:) work

### 8. Forms
- [ ] Contact form displays correctly
- [ ] All form fields are present
- [ ] Form validation works
- [ ] Submit button is styled correctly
- [ ] (Note: Backend integration needed for functionality)

### 9. SEO & Metadata
- [ ] Page titles are set correctly
- [ ] Meta descriptions are present
- [ ] Keywords are included
- [ ] Favicon is present (placeholder currently)

### 10. Accessibility
- [ ] Keyboard navigation works
- [ ] Color contrast meets WCAG AA standards
- [ ] Alt text for images (where applicable)
- [ ] Focus states are visible
- [ ] Semantic HTML is used

---

## Deployment Options

### Option A: Deploy to Vercel (Recommended)

#### Prerequisites
- [ ] GitHub account
- [ ] Vercel account (free tier available)

#### Steps
1. [ ] Push code to GitHub repository
2. [ ] Go to https://vercel.com
3. [ ] Click "Import Project"
4. [ ] Select your GitHub repository
5. [ ] Configure project:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `out`
6. [ ] Click "Deploy"
7. [ ] Wait for deployment to complete
8. [ ] Test deployed site

#### Post-Deployment
- [ ] Test all pages on live site
- [ ] Configure custom domain (if available)
- [ ] Set up environment variables (if needed)
- [ ] Enable analytics (optional)

---

### Option B: Deploy to Netlify

#### Prerequisites
- [ ] Netlify account (free tier available)

#### Steps
1. [ ] Run `npm run build` locally
2. [ ] Go to https://netlify.com
3. [ ] Drag and drop `out/` folder to Netlify
4. [ ] Wait for deployment
5. [ ] Test deployed site

#### Alternative (with Git)
1. [ ] Push code to GitHub
2. [ ] Connect Netlify to GitHub repository
3. [ ] Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `out`
4. [ ] Deploy

---

### Option C: Deploy to GitHub Pages

#### Prerequisites
- [ ] GitHub account
- [ ] Repository created

#### Steps
1. [ ] Update `next.config.js` with base path:
```javascript
const nextConfig = {
  output: 'export',
  basePath: '/repository-name',
  images: {
    unoptimized: true,
  },
}
```
2. [ ] Run `npm run build`
3. [ ] Push `out/` directory to `gh-pages` branch
4. [ ] Enable GitHub Pages in repository settings
5. [ ] Access site at: https://username.github.io/repository-name

---

## Post-Deployment Checklist

### 1. Functionality Test
- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Links work
- [ ] Images display
- [ ] Animations run smoothly
- [ ] Mobile menu works
- [ ] Forms display correctly

### 2. Performance Test
- [ ] Page load time is acceptable
- [ ] Images load quickly
- [ ] No console errors
- [ ] Animations don't lag

### 3. SEO Setup (Optional)
- [ ] Submit sitemap to Google Search Console
- [ ] Add Google Analytics
- [ ] Set up Google My Business
- [ ] Add schema markup (optional)

### 4. Analytics & Monitoring (Optional)
- [ ] Google Analytics installed
- [ ] Vercel Analytics enabled
- [ ] Error tracking set up (Sentry, etc.)

### 5. Domain Configuration (If applicable)
- [ ] Purchase domain name
- [ ] Configure DNS settings
- [ ] Set up SSL certificate (usually automatic)
- [ ] Test domain propagation

---

## Common Issues & Solutions

### Issue: Build fails
**Check:**
- [ ] All dependencies installed (`npm install`)
- [ ] No TypeScript errors
- [ ] No ESLint errors

**Fix:**
```bash
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

### Issue: Images not loading
**Check:**
- [ ] Image paths are correct
- [ ] Images are in `public/` directory
- [ ] Next.js Image component configured for static export

### Issue: 404 errors on deployed site
**Check:**
- [ ] Base path configured correctly (for GitHub Pages)
- [ ] Output directory is correct
- [ ] All pages exist in `out/` directory

### Issue: Styles not applying
**Check:**
- [ ] Tailwind CSS compiled correctly
- [ ] Global CSS imported in layout
- [ ] No conflicting styles

---

## Environment Variables (If Needed)

If you add environment variables later:

1. Create `.env.local` file:
```
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

2. Add to deployment platform:
   - Vercel: Settings → Environment Variables
   - Netlify: Site settings → Environment variables

3. Remember to prefix with `NEXT_PUBLIC_` for client-side access

---

## Maintenance Checklist

### Weekly
- [ ] Check site is accessible
- [ ] Monitor for broken links
- [ ] Review contact form submissions

### Monthly
- [ ] Update dependencies (`npm update`)
- [ ] Test all pages
- [ ] Review analytics
- [ ] Backup content

### Quarterly
- [ ] Update portfolio projects
- [ ] Review and update content
- [ ] Check for Next.js updates
- [ ] Performance audit

---

## Emergency Contacts

**Hosting Issues:**
- Vercel Support: https://vercel.com/support
- Netlify Support: https://www.netlify.com/support/

**Technical Issues:**
- Next.js Docs: https://nextjs.org/docs
- GitHub Issues: [Create issue in repository]

---

## Final Pre-Launch Checklist

Right before going live:

- [ ] ✅ All content is accurate and approved
- [ ] ✅ All images are optimized
- [ ] ✅ All links are tested
- [ ] ✅ Contact information is correct
- [ ] ✅ Forms are working
- [ ] ✅ Site is mobile-friendly
- [ ] ✅ Site loads quickly
- [ ] ✅ SEO metadata is complete
- [ ] ✅ Favicon is set
- [ ] ✅ Analytics are configured
- [ ] ✅ Domain is connected (if applicable)
- [ ] ✅ SSL is enabled
- [ ] ✅ Backup is created

---

## Launch Day

1. [ ] Deploy to production
2. [ ] Test live site thoroughly
3. [ ] Share URL with stakeholders
4. [ ] Monitor for issues in first 24 hours
5. [ ] Celebrate! 🎉

---

**Deployment prepared by**: Claude Code
**Date**: 2025-11-28
**Status**: Ready for deployment 🚀
