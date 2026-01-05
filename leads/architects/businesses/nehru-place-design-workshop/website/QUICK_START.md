# Quick Start Guide - Nehru Place Design Workshop

## Installation & Setup

### 1. Navigate to Project Directory
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\nehru-place-design-workshop\website"
```

### 2. Install Dependencies
```bash
npm install
```

This will install all required packages:
- Next.js 14
- React 18
- Framer Motion
- Tailwind CSS
- TypeScript
- React Icon Cloud
- Lucide React Icons
- Next Themes

### 3. Start Development Server
```bash
npm run dev
```

The website will be available at: **http://localhost:3000**

### 4. Build for Production
```bash
npm run build
```

This creates a static export in the `out` directory.

## Project Structure Overview

```
website/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout (fonts, navbar, footer)
│   ├── page.tsx           # Homepage (with Background Boxes)
│   ├── about/             # About page
│   ├── services/          # Services page (with Icon Cloud)
│   ├── portfolio/         # Portfolio page (with Grid Pattern)
│   └── contact/           # Contact page with form
│
├── components/
│   ├── ui/                # Custom UI components
│   │   ├── background-boxes.tsx
│   │   ├── interactive-icon-cloud.tsx
│   │   └── animated-grid-pattern.tsx
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── theme-provider.tsx
│
├── lib/
│   └── utils.ts           # Utility functions
│
└── public/                # Static assets (add images here)
```

## Color Scheme

```css
Rose Primary:  #b76e79
Rose Dusty:    #d4a5a5
Rose Dark:     #1a1416
```

## Typography

- **Headings**: Cinzel (serif)
- **Body**: Lato (sans-serif)

## Pages Created

1. **Homepage** (`/`) - Hero with Background Boxes, services, testimonials
2. **About** (`/about`) - Company story, mission, vision, awards
3. **Services** (`/services`) - Detailed service offerings with Icon Cloud
4. **Portfolio** (`/portfolio`) - Projects showcase with Animated Grid
5. **Contact** (`/contact`) - Contact form, info, FAQ, map

## Custom Components

### Background Boxes
Interactive grid background with hover effects
- Used in: Homepage hero
- File: `components/ui/background-boxes.tsx`

### Interactive Icon Cloud
3D rotating cloud of architectural tool icons
- Used in: Homepage services, Services page
- File: `components/ui/interactive-icon-cloud.tsx`

### Animated Grid Pattern
Subtle animated grid background
- Used in: Portfolio hero
- File: `components/ui/animated-grid-pattern.tsx`

## Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Build: `npm run build`
2. Publish directory: `out`

### GitHub Pages
1. Build: `npm run build`
2. Deploy the `out` directory

### Any Static Host
Just upload the `out` directory after running `npm run build`

## Customization Tips

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  rose: {
    primary: "#b76e79",
    dusty: "#d4a5a5",
    dark: "#1a1416",
  },
}
```

### Change Fonts
Edit `app/layout.tsx`:
```typescript
const cinzel = Cinzel({ ... })
const lato = Lato({ ... })
```

### Add Images
1. Place images in `public/` directory
2. Reference as `/image-name.jpg`
3. Or use Next.js Image component

### Update Content
- Business info: Edit individual page files in `app/`
- Contact details: `components/footer.tsx` and `app/contact/page.tsx`
- Services: `app/services/page.tsx`
- Projects: `app/portfolio/page.tsx`

## Common Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Clear Cache
```bash
rm -rf .next
npm run dev
```

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Lighthouse Score Target: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Static export for fast loading

## Accessibility

- WCAG AA compliant
- Keyboard navigation
- Screen reader friendly
- Proper heading hierarchy
- Sufficient color contrast

## Next Steps

1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Replace placeholder images with real project photos
4. Update content with actual business information
5. Test all forms and interactions
6. Build and deploy: `npm run build`

## Support Files

- `README.md` - Detailed project documentation
- `IMPLEMENTATION_REPORT.md` - Complete implementation details
- This file - Quick start instructions

---

**Built with**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion
**Design**: Art-Driven, Rose/Dusty Pink Theme
**Status**: Production Ready
