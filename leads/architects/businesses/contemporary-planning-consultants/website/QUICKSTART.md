# Quick Start Guide

Get the Contemporary Planning Consultants website running in 3 simple steps!

## Prerequisites Check

Ensure you have Node.js installed:
```bash
node --version
```
Should show v18.0.0 or higher.

## Installation (3 Steps)

### Step 1: Install Dependencies

Open terminal in the website directory and run:

```bash
npm install
```

This takes 2-3 minutes and installs all required packages.

### Step 2: Start Development Server

```bash
npm run dev
```

Wait for the message: "Ready in X ms"

### Step 3: Open in Browser

Navigate to: **http://localhost:3000**

Your website is now running locally!

## What You'll See

✅ **Homepage** with Vortex particle animation
✅ **About** page with Pulse Beams effects
✅ **Services** page with service details
✅ **Portfolio** page with project grid
✅ **Contact** page with form and information

## Build for Production

When ready to deploy:

```bash
npm run build
```

Static files will be in the `out/` folder - ready to upload to any web host!

## Replace Images

Before deploying, replace placeholder images:

1. Go to: `public/images/`
2. Replace these files with your project photos:
   - project-1.jpg
   - project-2.jpg
   - project-3.jpg
   - project-4.jpg

**Image specs**: 1200x800px, JPG format, < 500KB each

## Customize Content

Edit page files to update content:

- **Home**: `app/page.tsx`
- **About**: `app/about/page.tsx`
- **Services**: `app/services/page.tsx`
- **Portfolio**: `app/portfolio/page.tsx`
- **Contact**: `app/contact/page.tsx`

## Need Help?

📖 Full documentation: See `SETUP.md` and `PROJECT_SUMMARY.md`

## Deploy Checklist

Before going live:

- [ ] Install dependencies
- [ ] Test locally (npm run dev)
- [ ] Replace placeholder images
- [ ] Update contact information
- [ ] Review all page content
- [ ] Build for production (npm run build)
- [ ] Test the `out/` folder locally
- [ ] Deploy to hosting service

## Common Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Preview production build
npm run lint       # Check code quality
```

## Deployment Platforms

**Easiest**: Drag `out/` folder to:
- [Netlify Drop](https://app.netlify.com/drop)
- [Vercel](https://vercel.com)

**Traditional**: Upload `out/` folder contents via FTP to your web host.

---

**That's it!** 🎉 Your modern architect website is ready to go.
