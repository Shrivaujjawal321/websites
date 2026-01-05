# Quick Start Guide

## Get Your Website Running in 5 Minutes

### Step 1: Install Dependencies (2 minutes)

Open terminal in the `website` directory and run:

```bash
npm install
```

This will install all required packages (Next.js, React, Tailwind CSS, Framer Motion, etc.)

### Step 2: Add Images (2 minutes)

Download 12 architecture images and place them in `public/images/`:

**Quick option - Use Unsplash random images:**

```bash
# Navigate to images directory
cd public/images

# Download sample images (if you have curl/wget)
curl -L "https://source.unsplash.com/1920x1080/?modern-architecture" > project-1.jpg
curl -L "https://source.unsplash.com/1920x1080/?office-building" > project-2.jpg
curl -L "https://source.unsplash.com/1920x1080/?heritage-architecture" > project-3.jpg
curl -L "https://source.unsplash.com/1920x1080/?landscape-garden" > project-4.jpg
curl -L "https://source.unsplash.com/1920x1080/?modern-villa" > project-5.jpg
curl -L "https://source.unsplash.com/1920x1080/?boutique-hotel" > project-6.jpg
curl -L "https://source.unsplash.com/1920x1080/?university-campus" > project-7.jpg
curl -L "https://source.unsplash.com/1920x1080/?retail-interior" > project-8.jpg
curl -L "https://source.unsplash.com/1920x1080/?hotel-lobby" > service-hospitality.jpg
curl -L "https://source.unsplash.com/1920x1080/?urban-planning" > service-urban.jpg
curl -L "https://source.unsplash.com/1920x1080/?landscape-design" > service-landscape.jpg
curl -L "https://source.unsplash.com/1920x1080/?architecture-office" > about-story.jpg

cd ../..
```

**Manual option:**
1. Go to [Unsplash](https://unsplash.com/s/photos/architecture)
2. Download 12 architecture photos
3. Rename them as: project-1.jpg, project-2.jpg, etc.
4. Place in `public/images/` folder

See `IMAGES_NEEDED.md` for detailed image requirements.

### Step 3: Run Development Server (1 minute)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 4: Explore Your Website

Navigate through all 5 pages:
- **Home** (/) - Hero, services, projects, stats, testimonial
- **About** (/about) - Story, philosophy, timeline, credentials
- **Services** (/services) - Hospitality, urban planning, landscape
- **Portfolio** (/portfolio) - 8 projects, categories, stats
- **Contact** (/contact) - Form, info, FAQ, phone CTA

### Step 5: Build for Production

When ready to deploy:

```bash
npm run build
```

The static website will be generated in the `out/` directory.

---

## Troubleshooting

### Images not showing?
- Verify images are in `public/images/`
- Check filenames match exactly (case-sensitive)
- Use .jpg extension (not .jpeg)

### Installation fails?
- Ensure Node.js 18+ is installed
- Try: `npm cache clean --force`
- Then: `npm install` again

### Port already in use?
```bash
npm run dev -- -p 3001
```

### Build errors?
```bash
# Clear cache and rebuild
rm -rf .next
npm run dev
```

---

## Next Steps

1. **Customize Content**: Edit page files in `app/` directory
2. **Update Colors**: Modify `tailwind.config.ts`
3. **Change Fonts**: Update `app/layout.tsx`
4. **Add Real Images**: Replace placeholder images
5. **Configure Form**: Set up form submission backend
6. **Deploy**: Upload `out/` folder to hosting

---

## Key Files to Know

- `app/page.tsx` - Homepage content
- `app/globals.css` - Global styles
- `tailwind.config.ts` - Color scheme
- `components/Navbar.tsx` - Navigation
- `components/Footer.tsx` - Footer
- `package.json` - Dependencies

---

## Useful Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build static site
npm run start        # Preview production build

# Maintenance
npm run lint         # Check code quality
npm update           # Update dependencies
npm audit            # Security check
```

---

## Need Help?

1. Check `README.md` for project overview
2. Read `IMPLEMENTATION_GUIDE.md` for detailed docs
3. See `IMAGES_NEEDED.md` for image requirements
4. Review `PROJECT_SUMMARY.md` for complete specs

---

## Deployment Options

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Run `npm run build`
2. Drag `out/` folder to Netlify

### Any Static Host
1. Run `npm run build`
2. Upload `out/` folder contents

---

**You're all set!** 🎉

Your professional architecture website is ready to go.

**Website Features:**
✅ 5 complete pages
✅ Sage Green design
✅ Smooth animations
✅ Mobile responsive
✅ SEO optimized
✅ Production ready

---

*Creative Design & Build - 17 Years of Architectural Excellence*
