# Quick Start Guide
## Hauz Khas Construction Consultants Website

This guide will help you get the website up and running in minutes.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation & Development

### Step 1: Install Dependencies

```bash
cd website
npm install
```

This will install all required dependencies including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons

### Step 2: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The website will automatically reload when you make changes to the code.

## Building for Production

### Create Static Export

```bash
npm run build
```

This generates a static site in the `out/` directory that can be deployed to any hosting service.

### Preview Production Build

```bash
npm start
```

## Project Structure Overview

```
website/
├── app/                    # Next.js pages
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/            # Reusable components
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── ui/               # UI components
└── lib/                  # Utilities
```

## Key Pages

- **Homepage** (`/`) - Hero with animated background, services, stats
- **About** (`/about`) - Company story, team, credentials
- **Services** (`/services`) - Detailed service offerings
- **Portfolio** (`/portfolio`) - Project showcase with filters
- **Contact** (`/contact`) - Contact form and information

## Customization

### Colors

Edit `tailwind.config.ts` to modify the cream/ivory color scheme:

```typescript
colors: {
  cream: { DEFAULT: '#fffdd0' },
  ivory: { DEFAULT: '#f5f5dc' },
  dark: { DEFAULT: '#2a2820' },
}
```

### Typography

Fonts are configured in `app/layout.tsx`:
- Headings: Libre Caslon Text
- Body: PT Sans

### Content

All content is in the page files:
- `app/page.tsx` - Homepage content
- `app/about/page.tsx` - About content
- `app/services/page.tsx` - Services content
- `app/portfolio/page.tsx` - Portfolio projects
- `app/contact/page.tsx` - Contact form

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Deploy automatically

### Deploy to Netlify

1. Run `npm run build`
2. Upload `out/` folder to Netlify
3. Configure site settings

### Deploy to GitHub Pages

1. Run `npm run build`
2. Push `out/` folder to gh-pages branch
3. Enable GitHub Pages in repository settings

## Common Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Preview production build
npm run lint     # Run ESLint
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Need Help?

Check the following files:
- `README.md` - Full documentation
- `IMPLEMENTATION_REPORT.md` - Technical details
- `package.json` - Dependencies and scripts

## Performance Tips

1. Images are optimized automatically by Next.js
2. Static export ensures fast loading
3. Tailwind CSS minimizes CSS bundle size
4. Framer Motion animations use GPU acceleration

## Next Steps

1. ✅ Install dependencies
2. ✅ Run development server
3. ✅ Review pages and content
4. ✅ Customize colors/content if needed
5. ✅ Build for production
6. ✅ Deploy to hosting platform

Enjoy your new website! 🎉
