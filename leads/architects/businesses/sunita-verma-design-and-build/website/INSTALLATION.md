# Installation & Setup Guide

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Next.js 14.1.0
- React 18.2.0
- TypeScript 5.3.3
- Tailwind CSS 3.4.1
- Framer Motion 11.0.3
- Three.js 0.161.0
- And all other dependencies

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see the homepage with:
- Animated Background Paths hero section
- Interactive service cards with Canvas Reveal effects
- Team member tooltips
- And all other features

### 3. Build for Production

```bash
npm run build
```

This creates an optimized static export in the `out/` directory.

## Project Structure

```
website/
├── app/                      # Next.js 14 App Router
│   ├── globals.css          # Global styles + Tailwind
│   ├── layout.tsx           # Root layout (fonts, navbar, footer)
│   ├── page.tsx             # Home page
│   ├── about/page.tsx       # About page
│   ├── services/page.tsx    # Services page
│   ├── portfolio/page.tsx   # Portfolio page
│   └── contact/page.tsx     # Contact page
│
├── components/              # React components
│   ├── Navbar.tsx          # Navigation bar
│   ├── Footer.tsx          # Footer
│   └── ui/                 # UI components
│       ├── canvas-reveal-effect.tsx
│       ├── background-paths.tsx
│       ├── animated-tooltip.tsx
│       └── button.tsx
│
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
│
├── public/                 # Static assets
│
├── Configuration Files
├── .eslintrc.json         # ESLint config
├── .gitignore             # Git ignore rules
├── next.config.js         # Next.js config (static export)
├── package.json           # Dependencies
├── postcss.config.js      # PostCSS config
├── tailwind.config.ts     # Tailwind config (Jasper colors)
└── tsconfig.json          # TypeScript config
```

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot reload at http://localhost:3000

### Build
```bash
npm run build
```
Creates an optimized production build with static export

### Start Production Server (Preview)
```bash
npm start
```
Starts a production server (after build)

### Lint
```bash
npm run lint
```
Runs ESLint to check code quality

## Configuration

### Fonts
The project uses Google Fonts:
- **Arvo** (serif) for headings
- **Lato** (sans-serif) for body text

These are automatically loaded in `app/layout.tsx`.

### Colors (Jasper Theme)
Custom color palette defined in `tailwind.config.ts`:

```typescript
jasper: {
  DEFAULT: "#D73B3E",
  50: "#FAE8E9",
  100: "#F5D1D2",
  200: "#EBA3A5",
  300: "#E56B6D",
  400: "#DE4F52",
  500: "#D73B3E",
  600: "#A82C2F",
  700: "#7E2123",
  800: "#541618",
  900: "#2A0B0C",
  950: "#150506",
}
```

### Static Export
The site is configured for static export in `next.config.js`:

```javascript
{
  output: 'export',
  images: {
    unoptimized: true,
  },
}
```

## Deployment

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Import project on Vercel
3. Deploy automatically

### Option 2: Netlify
1. Build: `npm run build`
2. Publish directory: `out`
3. Deploy the `out` folder

### Option 3: Static Hosting (S3, GitHub Pages, etc.)
1. Run `npm run build`
2. Upload contents of `out/` folder to your hosting
3. Configure server to serve `index.html` for all routes

## Customization

### Update Business Information
Edit the following files to update business details:
- `app/page.tsx` - Home page content
- `app/about/page.tsx` - About page content
- `app/services/page.tsx` - Services descriptions
- `app/portfolio/page.tsx` - Project listings
- `app/contact/page.tsx` - Contact information
- `components/Footer.tsx` - Footer details

### Change Colors
Update the Jasper color values in `tailwind.config.ts` to match your brand.

### Add Images
Place images in the `public/` folder and reference them as `/your-image.jpg`.

### Modify Animations
Edit animation parameters in:
- `components/ui/canvas-reveal-effect.tsx` - Canvas reveal settings
- `components/ui/background-paths.tsx` - Path animation settings
- `components/ui/animated-tooltip.tsx` - Tooltip behavior

## Troubleshooting

### Build Errors
If you encounter build errors:
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Try `npm run build` again

### Canvas Reveal Not Working
Ensure WebGL is supported in your browser. Most modern browsers support it.

### Fonts Not Loading
Check internet connection. Fonts are loaded from Google Fonts CDN.

### Static Export Issues
Make sure you're not using features that require server-side rendering:
- No `getServerSideProps`
- No API routes
- All images use `unoptimized: true`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

The site is optimized for performance:
- Static export for fast loading
- Code splitting by route
- Lazy loading of components
- Optimized animations with Framer Motion
- Minimal bundle size with tree-shaking

## Support

For issues or questions about the codebase:
1. Check this documentation
2. Review `README.md`
3. Check `PROJECT_SUMMARY.md` for design decisions

## License

© 2025 Sunita Verma Design & Build. All rights reserved.
