# Elite Architecture Studio - Quick Start Guide

## Installation & Setup

### Step 1: Navigate to Project Directory
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\elite-architecture-studio\website"
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Run Development Server
```bash
npm run dev
```

Open your browser and visit: **http://localhost:3000**

## Build for Production

### Build Static Site
```bash
npm run build
```

This creates an optimized static build in the `/out` directory.

### Preview Production Build
```bash
npx serve out
```

## Project Pages

- **Home**: http://localhost:3000/
- **About**: http://localhost:3000/about/
- **Services**: http://localhost:3000/services/
- **Portfolio**: http://localhost:3000/portfolio/
- **Contact**: http://localhost:3000/contact/

## Key Features

### 1. Background Boxes (Home Hero)
Interactive animated grid with copper/bronze hover effects

### 2. Background Paths (About Page)
Flowing SVG animations with animated letter reveals

### 3. Pulse Beams (Contact Page)
Animated connection beams with gradient pulses

### 4. Responsive Design
Mobile-first design that works on all devices

### 5. Custom Color Theme
Copper (#b87333) and Bronze (#cd7f32) throughout

## Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
copper: {
  DEFAULT: "#your-color",
  // ... other shades
},
```

### Modify Content
- Business info in page components
- Contact details in `components/footer.tsx`
- Navigation in `components/navbar.tsx`

### Add Pages
1. Create new directory in `/app`
2. Add `page.tsx` file
3. Update navigation

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import to Vercel
3. Auto-deploy on push

### Netlify
1. Run `npm run build`
2. Upload `/out` folder
3. Configure settings

### GitHub Pages
1. Build: `npm run build`
2. Upload `/out` to gh-pages branch
3. Enable GitHub Pages

## File Structure
```
website/
├── app/              # Pages
├── components/       # React components
├── lib/             # Utilities
├── public/          # Static files
└── Configuration files
```

## Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm start` - Production server
- `npm run lint` - Run ESLint

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Support

For issues or questions, refer to:
- `README.md` - Full documentation
- `IMPLEMENTATION_REPORT.md` - Technical details

## Important Notes

1. This is a static export configuration
2. No server-side features (API routes, etc.)
3. Images are unoptimized for static hosting
4. Forms need backend integration
5. Replace placeholder favicon

---

**Ready to start?** Run `npm install && npm run dev`
