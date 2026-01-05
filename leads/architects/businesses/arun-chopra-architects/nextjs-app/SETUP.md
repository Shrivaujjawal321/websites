# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 in your browser

3. **Build for Production**
   ```bash
   npm run build
   ```
   This creates a static export in the `out` directory

## Project Details

### Design System

**Color Palette:**
- Primary: Gold/Yellow (#CA8A04, HSL: 45 93% 47%)
- Background: Slate 950 (#0F172A)
- Text: Slate 50 (#F8FAFC)
- Accents: Slate 700-900

**Typography:**
- Headings: Cormorant Garamond (Serif)
- Body: DM Sans (Sans-serif)

### Components Used

1. **Background Paths**: Animated SVG paths for subtle background motion
2. **Vortex**: Particle effect for hero sections
3. **Animated Grid Pattern**: Subtle grid animations

### Pages Included

- **Home** (`/`): Hero with vortex, services overview, featured projects, stats, CTA
- **About** (`/about`): Company story, values, team credentials
- **Services** (`/services`): Detailed service offerings with features
- **Portfolio** (`/portfolio`): Project showcase with categories
- **Contact** (`/contact`): Contact form and business information

### Key Features

- ✅ Static export ready (`output: 'export'`)
- ✅ Fully responsive design
- ✅ SEO optimized with proper meta tags
- ✅ Smooth animations with Framer Motion
- ✅ Optimized images in /public/images
- ✅ Accessible navigation with keyboard support
- ✅ Custom scrollbar styling
- ✅ Focus visible states

### Image Assets

All images are located in `/public/images/`:
- about-hero.png
- hero-bg.png
- project-1.png through project-4.png

### Business Information

- **Company**: Arun Chopra Architects
- **Location**: Civil Lines, Delhi NCR
- **Phone**: +91-11-85876935, +91-9885846679
- **Email**: contact@arunchopraarchi@rediffmail.com
- **Experience**: 12+ years
- **Projects**: 41+ completed
- **Team**: 15 professionals

### Services Offered

1. Heritage Conservation
2. Commercial Spaces
3. Educational Spaces
4. Healthcare Architecture

## Deployment

### Static Hosting

After building, deploy the `out` directory to any static host:

**Vercel:**
```bash
npm install -g vercel
vercel --prod
```

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=out
```

**GitHub Pages:**
Push the `out` directory to `gh-pages` branch

### Environment Variables

Create `.env.local` for local development:
```bash
cp .env.example .env.local
```

## Customization

### Colors
Edit `app/globals.css` and `tailwind.config.ts` to change the color scheme.

### Fonts
Fonts are configured in `app/layout.tsx`. Replace Cormorant Garamond and DM Sans with your preferred fonts.

### Content
Update content in individual page files (`app/*/page.tsx`).

### Images
Replace images in `/public/images/` with your own (maintain same filenames or update references).

## Support

For issues or questions:
- Review the README.md
- Check Next.js documentation: https://nextjs.org/docs
- Review component documentation in code comments

---

Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion
