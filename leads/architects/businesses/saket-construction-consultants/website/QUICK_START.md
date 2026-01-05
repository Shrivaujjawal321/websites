# Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies

Open a terminal in the website directory and run:

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js
- React Three Fiber
- Simplex Noise
- Lucide React icons

### 2. Run Development Server

```bash
npm run dev
```

Open your browser and navigate to [http://localhost:3000](http://localhost:3000)

You should see the website with:
- Animated Vortex hero section
- Interactive Canvas Reveal service cards
- Full navigation working
- All 5 pages accessible

### 3. Build for Production

When ready to deploy:

```bash
npm run build
```

This creates a static export in the `out` directory that can be deployed to any web server or hosting platform.

## What You'll See

### Home Page (/)
- Beautiful Vortex particle animation hero
- Three service cards with Canvas Reveal effects on hover
- Statistics section
- Client testimonial
- CTA sections

### About Page (/about)
- Company story and history
- Design philosophy
- Mission & Vision
- Timeline of milestones
- Awards & recognition
- Credentials

### Services Page (/services)
- Detailed service descriptions
- Process breakdown
- Approach methodology
- Project statistics

### Portfolio Page (/portfolio)
- Filterable project grid
- Category filters
- Project details with images
- Impact statistics

### Contact Page (/contact)
- Pulse Beams animated background
- Complete contact form
- Contact information
- Business hours
- FAQ section

## Customization Tips

### Change Colors
Edit `tailwind.config.ts` to modify the Moonstone color palette:
```typescript
colors: {
  moonstone: {
    primary: "#3AA8C1",  // Change these
    dark: "#267A8D",
    light: "#6DC4D6",
    // ...
  }
}
```

### Update Content
- Business info: Edit the respective page files in `app/`
- Contact details: Update `components/Footer.tsx` and `app/contact/page.tsx`
- Navigation: Modify `components/Navbar.tsx`

### Adjust Animations
- Vortex: Edit `components/ui/vortex.tsx` (particleCount, baseHue, etc.)
- Canvas Reveal: Edit `components/ui/canvas-reveal-effect.tsx`
- Pulse Beams: Edit `components/ui/pulse-beams.tsx`

## Deployment Options

### Netlify
1. Push code to GitHub
2. Connect repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `out`

### Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Vercel will auto-detect Next.js

### GitHub Pages
1. Build: `npm run build`
2. Push `out` directory to gh-pages branch

### Traditional Hosting
1. Build: `npm run build`
2. Upload `out` directory contents to web server

## Troubleshooting

### Installation Issues
If `npm install` fails, try:
```bash
npm install --legacy-peer-deps
```

### Build Errors
Ensure you're using Node.js 18 or higher:
```bash
node --version
```

### Canvas/WebGL Issues
If Canvas Reveal doesn't work, check:
- Browser supports WebGL
- Hardware acceleration is enabled
- Try a different browser (Chrome/Firefox recommended)

## Support

For questions or issues:
- Check the README.md for detailed documentation
- Review IMPLEMENTATION_SUMMARY.md for technical details
- Ensure all dependencies are installed correctly

## Project Structure Quick Reference

```
website/
├── app/                  # Pages (routing)
│   ├── about/           # /about
│   ├── contact/         # /contact
│   ├── portfolio/       # /portfolio
│   ├── services/        # /services
│   └── page.tsx         # / (home)
├── components/          # Reusable components
│   ├── ui/             # Advanced UI effects
│   ├── Navbar.tsx
│   └── Footer.tsx
└── lib/                # Utilities
    └── utils.ts
```

## Next Steps

1. Review the content and customize as needed
2. Replace placeholder images with actual project photos
3. Update contact information
4. Test all forms and interactions
5. Run a production build
6. Deploy to your preferred hosting platform

Enjoy your new modern website!
