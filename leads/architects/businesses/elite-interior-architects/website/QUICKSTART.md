# Elite Interior Architects - Quick Start Guide

## Overview

This is a modern Next.js 14 website for Elite Interior Architects featuring advanced UI components, custom animations, and a sophisticated Prussian Blue color scheme.

## Installation

```bash
# Navigate to the website directory
cd website

# Install dependencies
npm install
```

## Development

```bash
# Start the development server
npm run dev
```

The site will be available at **http://localhost:3000**

## Building for Production

```bash
# Create a production build
npm run build
```

This generates a static export in the `out/` directory ready for deployment.

## Project Structure

```
website/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home (Canvas Reveal hero)
│   ├── about/             # About (Pulse Beams hero)
│   ├── services/          # Services listing
│   ├── portfolio/         # Portfolio (Animated Grid hero)
│   └── contact/           # Contact form
├── components/
│   ├── navbar.tsx         # Site navigation
│   ├── footer.tsx         # Site footer
│   └── ui/                # Advanced UI components
├── lib/
│   └── utils.ts           # Utilities (cn function)
└── public/                # Static assets
```

## Key Features

- **Canvas Reveal Effect**: 3D animated dots using Three.js (Home page)
- **Pulse Beams**: SVG gradient animations (About page)
- **Animated Grid Pattern**: Dynamic dotted surface (Portfolio page)
- **Responsive Design**: Works on all screen sizes
- **Static Export**: No server required for hosting

## Pages

| Page | URL | Special Feature |
|------|-----|-----------------|
| Home | `/` | Canvas Reveal Effect |
| About | `/about` | Pulse Beams Animation |
| Services | `/services` | Service Details & Process |
| Portfolio | `/portfolio` | Animated Grid Pattern |
| Contact | `/contact` | Contact Form |

## Color Scheme

- **Primary**: Prussian Blue (#003153)
- **Secondary**: Deep Ocean (#1a5276)
- **Light**: Light Blue (#e8f4f8)

## Typography

- **Headings**: Merriweather (serif)
- **Body**: Fira Sans (sans-serif)

## Customization

### Changing Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  prussian: {
    DEFAULT: '#003153',
  },
  ocean: {
    DEFAULT: '#1a5276',
  },
  light: {
    DEFAULT: '#e8f4f8',
  },
}
```

### Modifying Content

- **Business Info**: Edit content in respective page files
- **Contact Details**: Update in `components/footer.tsx` and `app/contact/page.tsx`
- **Navigation**: Modify `components/navbar.tsx`

### Adding New Pages

1. Create a new directory in `app/`
2. Add a `page.tsx` file
3. Update navigation in `components/navbar.tsx`

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `out`

### GitHub Pages

```bash
# Build the site
npm run build

# Deploy the 'out' directory
```

## Important Notes

- All animation components use `"use client"` directive
- Three.js requires WebGL support
- Images need to be added to `public/` directory
- Contact form needs backend integration for actual submissions

## Dependencies

**Core:**
- Next.js 14
- React 18
- TypeScript

**UI/Animation:**
- Framer Motion
- Three.js + React Three Fiber
- Lucide React (icons)

**Styling:**
- Tailwind CSS
- clsx + tailwind-merge

## Support

For issues or questions about the codebase, refer to:
- `PROJECT_SUMMARY.md` - Comprehensive project documentation
- `README.md` - Standard project information

## Next Steps

1. **Add Images**: Replace placeholder gradients with actual project photos
2. **Backend Integration**: Connect contact form to email service
3. **Content Updates**: Update all business-specific content
4. **Testing**: Test on multiple devices and browsers
5. **SEO**: Customize metadata for each page
6. **Analytics**: Add Google Analytics or similar

## Performance Tips

- The site is optimized for static export
- Canvas Reveal uses requestAnimationFrame for smooth animations
- Framer Motion animations respect `prefers-reduced-motion`
- All images should be optimized before adding

---

**Built with Next.js 14, TypeScript, and Tailwind CSS**

Enjoy your modern architectural website!
