# Quick Start Guide
## Nikhil Chopra Construction Consultants Website

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Installation Steps

1. **Navigate to the project directory**
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\nikhil-chopra-construction-consultants\website"
```

2. **Install dependencies**
```bash
npm install
```

This will install all required packages:
- Next.js 14.2.5
- React 18.3.1
- TypeScript 5.5.3
- Tailwind CSS 3.4.7
- Framer Motion 11.3.19
- Three.js 0.167.1
- And more...

3. **Start the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to: http://localhost:3000

### What You'll See

**Home Page (/):**
- Stunning Vortex particle animation hero
- Stats showcasing 116+ projects
- Interactive service cards with Canvas Reveal effects
- Featured projects gallery
- Why Choose Us section

**About Page (/about):**
- Company story and credentials
- Vision, Mission, and Values
- Design approach breakdown

**Services Page (/services):**
- Sustainable Architecture details
- Hospitality Design offerings
- Landscape Architecture services
- 4-step design process

**Portfolio Page (/portfolio):**
- Filterable project gallery
- 9 showcase projects
- Categories: Commercial, Residential, Hospitality, Landscape

**Contact Page (/contact):**
- Contact form
- Location and hours
- Phone and email details

### Building for Production

**Generate static export:**
```bash
npm run build
```

**Output location:**
The static website will be in the `out/` directory

**Deploy:**
Upload the contents of `out/` to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any web server

### Color Theme

The website uses a unique **Antique Bronze** color scheme:
- Primary: #665D1E (rich bronze)
- Dark: #3D3711 (deep bronze)
- Light: #B8A84F (golden accents)

### Typography

- **Headings**: Bodoni Moda (elegant serif)
- **Body**: Open Sans (clean sans-serif)

### Advanced Features

1. **Vortex Effect** - Particle animation on home hero
2. **Canvas Reveal** - WebGL shader effects on service cards
3. **Animated Grid** - SVG pattern animations on backgrounds

### File Structure Overview

```
website/
├── app/              # Next.js pages
├── components/       # Reusable components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ui/          # Advanced UI components
├── lib/             # Utilities
├── public/          # Static assets
└── config files     # Next.js, Tailwind, TypeScript configs
```

### Customization Tips

**Change Colors:**
Edit `tailwind.config.ts` - modify the bronze color palette

**Update Business Info:**
Edit these files:
- `components/Footer.tsx` - footer contact details
- `app/contact/page.tsx` - contact page information
- `app/about/page.tsx` - company story

**Add Projects:**
Edit `app/portfolio/page.tsx` - add to the projects array

**Modify Services:**
Edit `app/services/page.tsx` - update the services array

### Common Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build static export
npm start           # Start production server (after build)

# Code Quality
npm run lint        # Run ESLint
```

### Support

For questions or issues:
- Email: info@nikhilchopracon.com
- Phone: +91-11-44784319

### Performance Tips

The website is optimized for performance:
- Static generation for fast loading
- Lazy loading of images
- Optimized animations (60fps)
- Minimal bundle size with Tailwind CSS
- CDN-hosted images (Unsplash)

### Browser Testing

Test in these browsers before deployment:
- ✓ Chrome (latest)
- ✓ Firefox (latest)
- ✓ Safari (latest)
- ✓ Edge (latest)
- ✓ Mobile Safari
- ✓ Chrome Mobile

### Next Steps

1. **Test all pages** - Navigate through all sections
2. **Test mobile** - Use responsive design mode
3. **Test forms** - Try the contact form
4. **Build** - Run `npm run build`
5. **Deploy** - Upload `out/` to your hosting

---

**Congratulations!** You now have a modern, professional architecture website running with Next.js 14 and advanced UI components.
