# Quick Start Guide

## Get Your Website Running in 3 Steps

### Step 1: Install Dependencies

Open your terminal in the `website` directory and run:

```bash
npm install
```

This will install all required packages (Next.js, React, Framer Motion, Three.js, etc.)

### Step 2: Start Development Server

```bash
npm run dev
```

Your website will be available at: **http://localhost:3000**

### Step 3: Build for Production

When ready to deploy:

```bash
npm run build
```

The static website will be generated in the `out/` directory.

## What You'll See

### Homepage
- Stunning Vortex particle animation hero section
- Interactive Canvas Reveal service cards
- Animated Icon Cloud for expertise display
- Full company information and CTAs

### About Page
- Company story and philosophy
- Design principles
- Mission & Vision
- Timeline of milestones
- Credentials and awards

### Services Page
- Detailed Commercial Spaces service
- Landscape Architecture service
- Process breakdown
- Project statistics

### Portfolio Page
- Filterable project gallery
- Categories: Residential, Commercial, Institutional, Landscape
- Project details and images
- Statistics overview

### Contact Page
- Interactive contact form
- Contact information
- FAQs
- Map placeholder

## Customization Tips

### Update Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: { DEFAULT: "#4682b4", ... },
  metallic: { DEFAULT: "#b0c4de", ... },
  dark: { DEFAULT: "#1a2633", ... },
}
```

### Update Content
Edit the respective page files in `app/` directory:
- `app/page.tsx` - Homepage
- `app/about/page.tsx` - About page
- `app/services/page.tsx` - Services page
- `app/portfolio/page.tsx` - Portfolio page
- `app/contact/page.tsx` - Contact page

### Update Navigation
Edit `components/navbar.tsx` to change menu items

### Update Footer
Edit `components/footer.tsx` to change footer content

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Netlify
1. Drag and drop the `out/` folder after build
2. Or connect GitHub repository

### Other Hosts
Upload the contents of `out/` directory to any static hosting service

## Need Help?

- Check the README.md for detailed documentation
- Review PROJECT_SUMMARY.md for complete project overview
- All pages are fully functional and production-ready

## Project Structure at a Glance

```
website/
├── app/              → All pages
├── components/       → Reusable components
│   └── ui/          → Special UI components
├── lib/             → Utilities
├── public/          → Static assets
└── Config files     → Next.js, Tailwind, TypeScript
```

Happy building! 🚀
