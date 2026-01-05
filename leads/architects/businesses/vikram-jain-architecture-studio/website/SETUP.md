# Setup Instructions

## Quick Start

Follow these steps to set up and run the Vikram Jain Architecture Studio website:

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js
- React Three Fiber
- shadcn/ui dependencies

### 2. Run Development Server

```bash
npm run dev
```

The website will be available at [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
```

This generates a static export in the `out` directory that can be deployed to any static hosting service.

## Design Features Implemented

### UI Components Used
- **Background Boxes** (Homepage): Animated golden grid that responds to hover
- **Canvas Reveal Effect** (About Page): Interactive reveal cards showing core values
- **Animated Tooltip** (Services Page): Team member showcase with smooth animations

### Color Scheme
- Primary: MIKADO YELLOW (#FFC40C)
- Gradients: Golden palette with amber and yellow tones
- Accents: Orange and gold variations

### Typography
- Headings: Playfair Display (elegant serif)
- Body: Cabin (clean sans-serif)

### Pages Created
1. **Home** (`/`) - Hero with Background Boxes, stats, services preview, featured projects
2. **About** (`/about`) - Story, values with Canvas Reveal Effect, team info
3. **Services** (`/services`) - Service details with Animated Tooltip for team
4. **Portfolio** (`/portfolio`) - Project showcase with filtering
5. **Contact** (`/contact`) - Contact form and business information

## Deployment

The site is configured for static export. After building:

```bash
npm run build
```

Deploy the `out` directory to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting service

## Troubleshooting

### Node Modules Issues
If you encounter dependency issues:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
Ensure you're using Node.js 18 or higher:
```bash
node --version
```

### TypeScript Errors
The build is configured to ignore TypeScript errors with `ignoreBuildErrors: true` for faster development.

## Development Notes

- The site uses Next.js App Router
- All pages are client components ("use client") for animations
- Static export is enabled in next.config.js
- Images are set to unoptimized for static deployment
- Custom fonts are loaded via next/font/google

## Business Contact

For questions about the business:
- Email: info@vikramjainarchi.com
- Phone: +91-11-45106710
- Location: Mayur Vihar, Delhi NCR

---

Built with Next.js 14, TypeScript, and Tailwind CSS
