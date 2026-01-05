# Quick Start Guide

Get your Creative Building Designers website running in minutes!

## Prerequisites

- Node.js 18.x or higher installed
- npm or yarn package manager
- Code editor (VS Code recommended)

## Step 1: Install Dependencies

```bash
cd website
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Tailwind CSS
- Framer Motion
- TypeScript
- And all other dependencies

## Step 2: Add Images

Before running, you need to add images to `public/images/`:

### Quick Option: Use Placeholder Services

For testing, use these placeholder URLs in your code:
```
https://placehold.co/1920x1080/0077cc/white?text=Hero
https://placehold.co/1200x800/0077cc/white?text=Project+1
```

### Recommended: Add Real Images

Download free architectural images from:
1. **Unsplash**: https://unsplash.com/s/photos/modern-architecture
2. **Pexels**: https://pexels.com/search/architecture

Save them as:
- `public/images/hero-bg.jpg`
- `public/images/about-hero.jpg`
- `public/images/project-1.jpg` through `project-6.jpg`

See `public/images/README.md` for detailed requirements.

## Step 3: Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

You should see the homepage with:
- Vortex animation effect
- Ocean blue color scheme
- Prata + Nunito Sans fonts
- Responsive navigation

## Step 4: Explore the Site

Navigate through all pages:
- **Home** (`/`) - Hero, services, projects
- **About** (`/about`) - Company story, values
- **Services** (`/services`) - Service offerings
- **Portfolio** (`/portfolio`) - Project gallery
- **Contact** (`/contact`) - Contact form

## Step 5: Customize Content

### Update Business Information

1. **Footer** (`components/Footer.tsx`):
```typescript
// Update contact details
{ icon: Phone, text: "+91 YOUR-NUMBER" },
{ icon: Mail, text: "your@email.com" },
```

2. **Contact Page** (`app/contact/page.tsx`):
```typescript
// Update contact info array
const contactInfo = [
  { title: "Visit Us", details: ["Your Address"] },
  // ...
];
```

### Modify Colors (Optional)

Edit `tailwind.config.ts`:
```typescript
ocean: {
  500: '#YOUR-COLOR',  // Change primary color
}
```

### Update Content

Each page file in `app/` contains content you can customize:
- Headlines
- Descriptions
- Service offerings
- Project descriptions
- Stats and numbers

## Step 6: Build for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized static site in the `out` folder.

### Test Production Build Locally

```bash
npm start
```

Or use a simple HTTP server:
```bash
npx serve out
```

## Step 7: Deploy

Choose your hosting platform:

### Easiest: Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Alternative: Netlify
1. Drag `out` folder to https://app.netlify.com/drop
2. Or connect GitHub repo for auto-deploy

See `DEPLOYMENT.md` for detailed deployment options.

## Common Issues

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

### Images Not Loading
- Check file paths use `/images/...` not relative paths
- Verify images are in `public/images/`
- Check file names match exactly (case-sensitive)

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### TypeScript Errors
```bash
# Check for missing type definitions
npm run lint
```

## Development Tips

### Hot Reload
- Save any file and browser auto-refreshes
- Changes appear instantly in dev mode

### Component Organization
```
components/
├── Navbar.tsx      # Navigation bar
├── Footer.tsx      # Site footer
└── ui/             # Reusable UI components
    ├── vortex.tsx
    └── background-paths.tsx
```

### Page Creation
To add a new page:
```bash
# Create new directory
mkdir app/new-page

# Create page file
touch app/new-page/page.tsx
```

### Styling Tips
- Use Tailwind classes: `className="bg-ocean-500 text-white"`
- Custom styles in `app/globals.css`
- Component-specific styles with Tailwind

## Testing Checklist

Before deploying, verify:

- [ ] All pages load correctly
- [ ] Navigation works on mobile
- [ ] Images display properly
- [ ] Contact form validates input
- [ ] Animations perform smoothly
- [ ] No console errors
- [ ] Responsive on mobile/tablet/desktop
- [ ] Fast page load times

## Performance Optimization

### Check Performance
```bash
# Run Lighthouse in Chrome DevTools
# Target: 90+ score
```

### Optimize Images
- Use WebP format when possible
- Compress images (aim for <500KB each)
- Tools: TinyPNG, Squoosh

### Monitor Bundle Size
```bash
npm run build
# Check output for bundle sizes
```

## Support & Documentation

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind Docs**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/

## Project Structure Reference

```
website/
├── app/              # Pages and routing
├── components/       # React components
├── lib/             # Utility functions
├── public/          # Static assets
├── package.json     # Dependencies
└── README.md        # Full documentation
```

## Next Steps

1. ✅ Get development server running
2. ✅ Add images
3. ✅ Customize content
4. ✅ Test thoroughly
5. ✅ Build for production
6. ✅ Deploy to hosting

## Need Help?

- Check `README.md` for detailed documentation
- Review `DEPLOYMENT.md` for deployment guides
- See `PROJECT_SUMMARY.md` for technical overview

---

**You're ready to go!** 🚀

Run `npm run dev` and start building your architectural showcase.
