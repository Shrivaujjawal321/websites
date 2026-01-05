# Quick Start Guide - Nexus Associates Website

## Installation & Running

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

### 3. Build for Production
```bash
npm run build
```

The static site will be generated in the `out` directory.

## Project Features

### Pages
- **/** - Home page with Background Boxes hero
- **/about** - Company information and values
- **/services** - Three main architectural services
- **/portfolio** - Filterable project gallery (9 projects)
- **/contact** - Contact form with Pulse Beams effect

### Design System
- **Colors**: Dusty Blue (#6A7BA2, #3D4F7C, #A9B8D4)
- **Fonts**: Cormorant Garamond (headings) + Nunito (body)
- **Components**: Background Boxes, Pulse Beams, Animated Grid

### Key Technologies
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

## Customization

### Update Business Info
Edit these files:
- `components/Footer.tsx` - Contact details in footer
- `app/contact/page.tsx` - Contact page information
- `app/page.tsx` - Home page content

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: "#6A7BA2", // Change this
    dark: "#3D4F7C",    // And this
    light: "#A9B8D4",   // And this
  }
}
```

### Update Images
Replace Unsplash URLs in:
- `app/page.tsx` - Home page projects
- `app/portfolio/page.tsx` - Portfolio projects
- `app/services/page.tsx` - Service images
- `app/about/page.tsx` - About page image

## Deployment

### Vercel (Recommended)
```bash
vercel
```

### Netlify
1. Drag and drop the `out` folder to Netlify
2. Or connect GitHub repo

### GitHub Pages
1. Push to GitHub
2. Enable GitHub Pages
3. Point to `gh-pages` branch or `out` folder

## Support

For questions or issues:
- Email: info@nexusassociates.com
- Phone: +91-11-44974997

---

Built with modern web technologies for Nexus Associates
