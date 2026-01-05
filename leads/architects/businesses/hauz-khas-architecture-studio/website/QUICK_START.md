# Quick Start Guide

## Welcome to Hauz Khas Architecture Studio Website

This is a production-ready Next.js 14 website with stunning visual effects and modern architecture.

## Getting Started

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- And more...

### Step 2: Run Development Server

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 3: Build for Production

```bash
npm run build
```

This creates an optimized static export in the `/out` directory.

## What You'll See

### Home Page (/)
- Stunning Vortex particle animation in the hero
- Services overview with 3 main offerings
- Statistics showcase
- Call-to-action section

### About Page (/about)
- Pulse Beams animation in hero
- Company story and credentials
- Core values section
- Team expertise overview

### Services Page (/services)
- Detailed service offerings
- Process workflow (4 steps)
- Features and deliverables

### Portfolio Page (/portfolio)
- Animated Grid Pattern in hero
- 6 project showcases with categories
- Project statistics
- Client testimonials space

### Contact Page (/contact)
- Working contact form
- Contact information cards
- Map placeholder
- Quick call buttons

## Key Features

- **Responsive Design** - Works perfectly on all devices
- **Dark Theme** - Sophisticated midnight/navy color scheme
- **Smooth Animations** - Vortex, Pulse Beams, Animated Grid
- **Type Safety** - Full TypeScript coverage
- **SEO Ready** - Optimized metadata
- **Fast Performance** - Static export for speed

## Color Scheme

- **Midnight**: #191970 (Primary)
- **Navy**: #000080 (Secondary)
- **Light**: #e8ecf4 (Text/Accents)

## Typography

- **Headings**: Spectral (Serif)
- **Body**: Jost (Sans-serif)

## Project Structure

```
├── app/              # Pages (Next.js App Router)
├── components/       # Reusable components
├── lib/             # Utilities
└── public/          # Static assets
```

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Customization

### Change Colors
Edit `tailwind.config.ts` to modify the color scheme.

### Update Content
Edit page files in the `app/` directory.

### Add Components
Add new components in `components/` directory.

### Modify Animations
Adjust animation parameters in component files:
- `components/ui/vortex.tsx`
- `components/ui/pulse-beams.tsx`
- `components/ui/animated-grid-pattern.tsx`

## Business Information

The website displays:
- **Company**: Hauz Khas Architecture Studio
- **Location**: Vasant Vihar, Delhi NCR
- **Phone**: +91-11-94282031
- **Email**: contact@hauzkhasarchite@hotmail.com
- **Experience**: 13 years
- **Team**: 6 professionals
- **Projects**: 125+ completed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Need Help?

Refer to these files:
- `PROJECT_DOCUMENTATION.md` - Comprehensive documentation
- `IMPLEMENTATION_SUMMARY.md` - Implementation details
- `STRUCTURE.md` - Project structure overview

## Tips

1. **Mobile First** - Design is responsive from mobile up
2. **Performance** - Built for static export (super fast)
3. **Accessibility** - WCAG compliant colors and markup
4. **Modern** - Uses latest Next.js 14 App Router
5. **Type Safe** - TypeScript catches errors early

## What's Next?

After running the site:
1. Review the design and animations
2. Customize colors and content as needed
3. Add your own images to `/public`
4. Connect contact form to backend API
5. Deploy to Vercel, Netlify, or any static host

## Deployment

Since this is a static export, you can deploy to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **GitHub Pages**
- **AWS S3**
- **Any static hosting**

Simply upload the contents of the `/out` directory after building.

---

**Ready to go!** Just run `npm install` and `npm run dev` to start.

Enjoy your new modern architecture studio website!
