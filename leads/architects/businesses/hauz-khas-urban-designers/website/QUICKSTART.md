# Quick Start Guide

## Installation & Setup

### 1. Navigate to Project Directory
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\hauz-khas-urban-designers\website"
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- Next.js 14.2.5
- React 18.3.1
- TypeScript 5.5.3
- Tailwind CSS 3.4.6
- Framer Motion 11.3.0
- And all other required packages

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run production server (after build)
npm run start

# Run ESLint
npm run lint
```

## Project Structure

```
website/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout (fonts, navbar, footer)
│   ├── globals.css        # Global styles
│   ├── page.tsx           # Homepage (/)
│   ├── about/            # About page (/about)
│   ├── services/         # Services page (/services)
│   ├── portfolio/        # Portfolio page (/portfolio)
│   └── contact/          # Contact page (/contact)
├── components/
│   ├── navbar.tsx        # Site navigation
│   ├── footer.tsx        # Site footer
│   └── ui/               # Reusable UI components
│       ├── vortex.tsx
│       ├── background-paths.tsx
│       ├── pulse-beams.tsx
│       └── button.tsx
├── lib/
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## Key Features

### Pages
1. **Homepage** - Vortex animation hero
2. **About** - Background Paths animation
3. **Services** - Service breakdown
4. **Portfolio** - Project showcase
5. **Contact** - Pulse Beams animation with form

### Color Scheme
- Primary: Burgundy (#800020)
- Secondary: Maroon (#722f37)
- Light: #faf5f5

### Typography
- Headings: Antic Slab
- Body: Nunito Sans

## Making Changes

### Update Content
All page content is in `app/*/page.tsx` files. Edit the JSX to update text, images, or layout.

### Modify Colors
Edit `tailwind.config.ts` to change the color scheme:
```typescript
colors: {
  burgundy: {
    900: '#800020',  // Change this
    // ...
  }
}
```

### Add Pages
Create new folders in `app/` directory:
```
app/
└── new-page/
    └── page.tsx
```

### Styling
Use Tailwind CSS classes directly in components:
```tsx
<div className="bg-burgundy-900 text-light p-8">
  Content here
</div>
```

## Building for Production

### Static Export
```bash
npm run build
```

This creates an `out/` directory with static HTML, CSS, and JavaScript files.

### Deploy the `out/` Folder to:
- Vercel (recommended - automatic)
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting service

## Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000 (Windows)
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Check for TypeScript errors
npx tsc --noEmit

# Check for ESLint errors
npm run lint
```

## Performance Tips

- Images are unoptimized for static export
- Use WebP format for images when possible
- Keep bundle size small by avoiding large dependencies
- Test on mobile devices regularly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Need Help?

Check these files for more information:
- `README.md` - Detailed documentation
- `PROJECT_SUMMARY.md` - Complete project overview
- `package.json` - Dependencies and scripts

## Business Contact

**Hauz Khas Urban Designers**
- Phone: +91-9836284776
- Email: info@hauzkhasurbande.com
- Location: Defence Colony, Delhi NCR

---

Ready to build something amazing! 🚀
