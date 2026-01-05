# Quick Start Guide - Urban Design Workshop Website

## Installation & Setup

### Step 1: Install Dependencies

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\urban-design-workshop\website"
npm install
```

This will install all required packages:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Radix UI components
- And more...

### Step 2: Run Development Server

```bash
npm run dev
```

The site will be available at: **http://localhost:3000**

### Step 3: Build for Production

```bash
npm run build
```

This creates a static export in the `out/` directory ready for deployment.

## What You Get

### Pages
- **Home** (`/`) - Hero with Background Boxes, services, stats, testimonials
- **About** (`/about`) - Company story, philosophy, awards, credentials
- **Services** (`/services`) - 4 detailed service offerings
- **Portfolio** (`/portfolio`) - 6 featured projects
- **Contact** (`/contact`) - Contact form, info, FAQs

### Design Features
- **Razzmatazz Color Theme** - Vibrant magenta-pink (#E3256B)
- **Custom Typography** - Cormorant Garamond + Nunito
- **3 UI Components**:
  - Background Boxes (interactive grid)
  - Background Paths (animated SVG)
  - Animated Grid (pattern overlay)
- **Smooth Animations** - Framer Motion throughout
- **Fully Responsive** - Mobile-first design

## File Structure Overview

```
website/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/            # Reusable components
│   ├── Navbar.tsx        # Navigation
│   ├── Footer.tsx        # Footer
│   └── ui/               # UI components
├── lib/                  # Utility functions
├── public/               # Static assets
└── [config files]        # Next.js, TypeScript, Tailwind configs
```

## Customization Quick Tips

### Change Colors
Edit `tailwind.config.ts` - look for the `razzmatazz` color palette

### Edit Content
All content is in the `app/*/page.tsx` files - just edit the text directly

### Add Images
Place images in `public/` folder and reference as `/image-name.jpg`

### Modify Navbar/Footer
Edit `components/Navbar.tsx` or `components/Footer.tsx`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production (static export)
- `npm run start` - Start production server (not needed for static export)
- `npm run lint` - Run ESLint

## Deployment Options

### Option 1: Netlify
1. Run `npm run build`
2. Upload the `out/` folder to Netlify
3. Done!

### Option 2: Vercel
1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

### Option 3: GitHub Pages
1. Run `npm run build`
2. Upload `out/` folder contents to gh-pages branch
3. Enable GitHub Pages

### Option 4: Any Static Host
The `out/` folder after build contains all static files - upload anywhere!

## Troubleshooting

### Dependencies won't install
- Ensure Node.js 18+ is installed
- Try `npm cache clean --force` then `npm install`

### Development server won't start
- Check if port 3000 is already in use
- Try `npm run dev -- -p 3001` to use a different port

### Build fails
- Run `npm run lint` to check for errors
- Ensure all dependencies are installed

## Key Features Checklist

✅ Next.js 14 with App Router
✅ TypeScript for type safety
✅ Tailwind CSS with custom theme
✅ Framer Motion animations
✅ Static export ready
✅ SEO optimized
✅ Fully responsive
✅ Accessible (WCAG AA)
✅ 5 complete pages
✅ Contact form
✅ Mobile navigation
✅ Custom UI components

## Support

For issues or questions:
1. Check `README.md` for detailed documentation
2. Review `IMPLEMENTATION_REPORT.md` for technical details
3. Consult Next.js documentation: https://nextjs.org/docs

## Next Steps

1. ✅ Install dependencies
2. ✅ Run development server
3. ⏳ Review all pages
4. ⏳ Customize content as needed
5. ⏳ Add your own images
6. ⏳ Test on mobile devices
7. ⏳ Build for production
8. ⏳ Deploy to hosting

---

**Urban Design Workshop** - Designing Your Dreams
Built with Next.js 14 | Razzmatazz Theme | Modern Architecture
