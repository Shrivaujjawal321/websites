# Quick Start Guide - Nehru Place Architects Website

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

This creates a static export in the `/out` directory.

## Project Features

### Pages
- **Homepage** (`/`) - Vortex particle animation hero
- **About** (`/about`) - Background Paths animation
- **Services** (`/services`) - Comprehensive service details
- **Portfolio** (`/portfolio`) - Project showcase gallery
- **Contact** (`/contact`) - Pulse Beams animation + contact form

### Design Highlights
- **Color Scheme**: Ocean/Deep Sea (#006994, #1b4d6e, #f0f8ff)
- **Typography**: Philosopher (headings) + Source Sans Pro (body)
- **Animations**: Vortex, Background Paths, Pulse Beams
- **Responsive**: Mobile, tablet, desktop optimized

### Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

## File Structure

```
website/
├── app/              # Pages and layout
├── components/       # React components
├── lib/             # Utilities
├── public/          # Static files
└── config files     # Next.js, Tailwind, TypeScript
```

## Customization

### Change Colors
Edit `tailwind.config.ts` - modify the `ocean` color values.

### Change Fonts
Edit `app/layout.tsx` - import different Google Fonts.

### Edit Content
All content is in `app/*/page.tsx` files - edit directly.

### Modify Animations
- Vortex: `components/ui/vortex.tsx`
- Background Paths: `components/ui/background-paths.tsx`
- Pulse Beams: `components/ui/pulse-beams.tsx`

## Deployment

The static export in `/out` can be deployed to:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting

## Support

For detailed information, see `IMPLEMENTATION_REPORT.md`.

## Business Info

**Nehru Place Architects**
- Location: Preet Vihar, Delhi NCR
- Phone: +91-11-78385241, +91-8816231048
- Email: info@nehruplacearchi.com
- Experience: 15+ years, 99+ projects
