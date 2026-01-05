# Setup Guide - Modern Architecture Studio Website

## Quick Start

Follow these steps to get the website running on your local machine.

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Step 1: Install Dependencies

Open a terminal in the `website` directory and run:

```bash
npm install
```

This will install all required dependencies including:
- Next.js 14
- React 18
- Tailwind CSS
- Framer Motion
- Three.js
- TypeScript
- And all other required packages

### Step 2: Run Development Server

```bash
npm run dev
```

The website will be available at `http://localhost:3000`

### Step 3: Build for Production

When ready to deploy:

```bash
npm run build
```

This creates a static export in the `out/` directory.

## Project Structure Overview

```
website/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout (includes Navbar & Footer)
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── navbar.tsx         # Navigation
│   ├── footer.tsx         # Footer
│   └── ui/               # Special UI components
├── lib/                   # Utilities
├── public/               # Static assets
└── Configuration files
```

## Key Features

### 1. Background Boxes (Homepage Hero)
- Interactive grid with hover effects
- Amber/gold color animations
- Framer Motion powered

### 2. Animated Grid Pattern (Services Page)
- Subtle animated grid background
- Responsive to viewport size
- SVG-based for performance

### 3. Dotted Surface (Portfolio Page)
- 3D wave animation using Three.js
- Theme-aware colors
- Performance optimized

## Customization

### Colors
Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: "#ffbf00",  // Change primary amber
  gold: "#ffd700",     // Change gold accent
  dark: "#1a1708",     // Change dark background
}
```

### Typography
Fonts are loaded from Google Fonts in `app/layout.tsx`:
- Playfair Display SC (headings)
- Cantarell (body text)

### Content
Edit page files in `app/` directory to update content:
- `app/page.tsx` - Homepage
- `app/about/page.tsx` - About page
- `app/services/page.tsx` - Services
- `app/portfolio/page.tsx` - Portfolio
- `app/contact/page.tsx` - Contact

## Deployment

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Option 2: Netlify
1. Build the project: `npm run build`
2. Upload `out/` directory to Netlify
3. Configure redirects if needed

### Option 3: Static Hosting
1. Build: `npm run build`
2. Upload `out/` directory to any static host:
   - AWS S3
   - GitHub Pages
   - Cloudflare Pages
   - Your own server

## Troubleshooting

### Issue: Components not rendering
**Solution**: Make sure all dependencies are installed with `npm install`

### Issue: Build fails
**Solution**: Clear `.next` directory and rebuild:
```bash
rm -rf .next
npm run build
```

### Issue: Three.js performance issues
**Solution**: The Dotted Surface component is performance-intensive. Consider:
- Reducing particle count in `dotted-surface.tsx`
- Disabling on mobile devices
- Using a static image alternative

## Support

For questions or issues:
- Email: info@modernarchitect.com
- Phone: +91-8813288293

## Next Steps

1. ✅ Install dependencies
2. ✅ Run development server
3. ✅ Customize content
4. ✅ Add your own images
5. ✅ Test on different devices
6. ✅ Build and deploy

Happy coding!
