# Quick Start Guide - Premium Design & Build Website

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React (icons)
- simplex-noise (for Vortex component)
- All required dev dependencies

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
```

This creates an optimized static build in the `out/` directory.

### 4. Preview Production Build

```bash
npm start
```

## Project Overview

### Pages
- **Home** (`/`) - Hero with Background Boxes, services, projects, testimonials
- **About** (`/about`) - Company story with Vortex animation
- **Services** (`/services`) - Detailed service descriptions
- **Portfolio** (`/portfolio`) - Filterable project gallery
- **Contact** (`/contact`) - Contact form and information

### Design Theme
- **Color**: Feldgrau (sophisticated gray-green)
- **Fonts**: Vollkorn (headings) + Fira Sans (body)

### Key Features
- Responsive design (mobile-first)
- Advanced animations (Framer Motion)
- Static site generation
- TypeScript for type safety
- Accessible (WCAG AA)

## File Locations

### Pages
All pages are in `app/` directory using Next.js 14 App Router.

### Components
- Reusable components: `components/`
- UI components: `components/ui/`

### Styles
- Global styles: `app/globals.css`
- Tailwind config: `tailwind.config.ts`

### Images
All images are in `public/images/`

## Customization

### Colors
Edit `tailwind.config.ts` to modify the Feldgrau color palette.

### Content
- Business info: Update in respective page files
- Contact details: Update in `components/Footer.tsx` and `app/contact/page.tsx`

### Images
Replace images in `public/images/` directory.

## Deployment

### Static Export
The site is configured for static export. After building:

```bash
npm run build
```

Deploy the `out/` directory to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

### Environment
No environment variables required for basic functionality.

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance
- Optimized images
- Code splitting
- Lazy loading
- Static generation

---

**Questions?** Check `README.md` for detailed documentation.
