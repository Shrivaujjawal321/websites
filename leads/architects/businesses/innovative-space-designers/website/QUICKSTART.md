# Quick Start Guide

## Installation & Development

### 1. Install Dependencies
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
- And all other dependencies

### 2. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

This creates a static export in the `/out` folder ready for deployment.

## Project Structure Overview

```
website/
├── app/              # Next.js 14 App Router pages
│   ├── page.tsx      # Home (Canvas Reveal hero)
│   ├── about/        # About page
│   ├── services/     # Services (Background Boxes)
│   ├── portfolio/    # Portfolio with filtering
│   └── contact/      # Contact (Pulse Beams)
│
├── components/       # Reusable components
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── ui/          # Special UI components
│
├── lib/             # Utilities
└── public/          # Static assets
```

## Key Features Implemented

### UI Components
1. **Canvas Reveal Effect** - 3D WebGL hero animation (Home page)
2. **Background Boxes** - Interactive grid pattern (Services page)
3. **Pulse Beams** - Animated SVG beams (Contact page)

### Design System
- **Colors:** Mocha (#967969), Espresso (#3c2415), Cream (#f9f6f3)
- **Fonts:** Sorts Mill Goudy (headings), Gudea (body)
- **Animations:** Framer Motion throughout

### Pages
- ✓ Home with Canvas Reveal hero
- ✓ About with company info
- ✓ Services with Background Boxes
- ✓ Portfolio with category filtering
- ✓ Contact with Pulse Beams & form

## Customization Quick Reference

### Update Business Info
- **Contact details:** `components/footer.tsx`
- **About content:** `app/about/page.tsx`
- **Services:** `app/services/page.tsx`
- **Projects:** `app/portfolio/page.tsx`

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  mocha: {
    DEFAULT: '#967969',  // Change this
    // ...
  }
}
```

### Replace Images
Current images are from Unsplash. Replace URLs in:
- `app/page.tsx`
- `app/about/page.tsx`
- `app/services/page.tsx`
- `app/portfolio/page.tsx`

## What's NOT Included

Per your requirements, the following are NOT done:
- ❌ Dependencies NOT installed (you need to run `npm install`)
- ❌ Build NOT executed (you need to run `npm run build`)

## Deployment

After building, deploy the `/out` folder to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting

## Troubleshooting

### Canvas Reveal not showing?
- Check browser WebGL support
- Ensure Three.js dependencies installed

### Tailwind styles not working?
- Run `npm install` to ensure all dependencies are installed
- Check `globals.css` is imported in `layout.tsx`

### Build errors?
- Delete `.next` and `node_modules`
- Run `npm install` again
- Run `npm run build`

## Support

For Next.js help: https://nextjs.org/docs
For Tailwind help: https://tailwindcss.com/docs
For Framer Motion: https://www.framer.com/motion/

---

**Ready to go! Just run `npm install` and `npm run dev`**
