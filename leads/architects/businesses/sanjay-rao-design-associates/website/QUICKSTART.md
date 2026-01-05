# Quick Start Guide

## Get Your Website Running in 3 Steps

### Step 1: Install Dependencies

Open your terminal in this directory and run:

```bash
npm install
```

This will install all required packages including Next.js, React, Framer Motion, Three.js, and more.

### Step 2: Start Development Server

```bash
npm run dev
```

Your website will be available at: **http://localhost:3000**

### Step 3: Build for Production

When you're ready to deploy:

```bash
npm run build
```

This creates a static export in the `out` folder that you can deploy anywhere.

---

## What You Get

- **Home Page**: Hero with animated grid, services with canvas reveal, stats
- **About Page**: Company story, values, credentials
- **Services Page**: Detailed services with interactive animations
- **Portfolio Page**: Filterable project gallery (8 projects)
- **Contact Page**: Contact form and information

## Key Features

✨ **Canvas Reveal Effect** - Interactive 3D animations on hover
✨ **Animated Tooltips** - Team member showcase with spring physics
✨ **Animated Grid** - Beautiful background patterns
✨ **Sunset Orange Theme** - Warm, distinctive color palette
✨ **Custom Fonts** - Aleo (headings) + Signika (body)
✨ **Fully Responsive** - Perfect on all devices
✨ **Static Export** - Deploy anywhere (Vercel, Netlify, GitHub Pages)

## Customization Tips

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: '#FAD6A5',  // Change these
    dark: '#D4A86A',
    light: '#FCE5C5',
  },
}
```

### Update Content
- **Business info**: Edit in each page file
- **Services**: `app/services/page.tsx`
- **Projects**: `app/portfolio/page.tsx`
- **Contact**: `app/contact/page.tsx`

### Add Images
Place images in `public/` folder and reference as `/image-name.jpg`

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Build: `npm run build`
2. Upload the `out` folder

### GitHub Pages
1. Build: `npm run build`
2. Push `out` folder to gh-pages branch

## Common Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Check code quality
```

## Need Help?

- Check `README.md` for detailed documentation
- Check `PROJECT_SUMMARY.md` for complete feature list
- Contact: info@sanjayraodesign.com

## Business Information

- **Company**: Sanjay Rao Design Associates
- **Location**: Karol Bagh, Delhi NCR
- **Phone**: +91-11-88514539
- **Email**: info@sanjayraodesign.com

---

**You're all set!** Run `npm run dev` and visit http://localhost:3000 to see your new website.
