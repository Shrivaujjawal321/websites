# Nexus Architects - Setup Guide

## Installation Instructions

### 1. Install Dependencies

Navigate to the website directory and install all required packages:

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\nexus-architects\website"
npm install
```

### 2. Development Server

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

### 3. Build for Production

Create a production build with static export:

```bash
npm run build
```

The static files will be generated in the `out` directory.

### 4. Preview Production Build

After building, you can preview the production version:

```bash
npm start
```

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and navigation
│   ├── globals.css         # Global styles and Tailwind
│   ├── page.tsx            # Home page with Vortex hero
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services with Canvas Reveal
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio showcase
│   └── contact/
│       └── page.tsx        # Contact form with Icon Cloud
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── ui/
│       ├── vortex.tsx      # Vortex effect component
│       ├── canvas-reveal-effect.tsx
│       └── icon-cloud.tsx  # Icon cloud component
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## Design System

### Color Scheme - Malachite Green

- **Primary**: `#0BDA51` (malachite-500)
- **Dark**: `#046307` (malachite-700)
- **Light Accents**: `#98FB98` (malachite-200)

### Typography

- **Headings**: Playfair Display (serif) - `font-playfair`
- **Body Text**: Source Sans 3 (sans-serif) - `font-source`

### UI Components

1. **Vortex Effect** - Used in hero section with particle animation
2. **Canvas Reveal Effect** - Interactive service cards with hover animation
3. **Icon Cloud** - 3D rotating icon sphere on contact page

## Key Features

- ✅ Next.js 14 with App Router
- ✅ TypeScript for type safety
- ✅ Tailwind CSS with custom theme
- ✅ Framer Motion animations
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Static site generation (`output: 'export'`)
- ✅ Advanced UI components (Vortex, Canvas Reveal, Icon Cloud)
- ✅ SEO-friendly structure
- ✅ Accessible navigation

## Pages Overview

### Home (`/`)
- Hero section with Vortex particle effect
- About preview section
- Statistics showcase
- Services overview
- CTA section

### About (`/about/`)
- Company story
- Credentials and statistics
- Core values
- Team information

### Services (`/services/`)
- Three main service cards with Canvas Reveal Effect:
  - Sustainable Architecture
  - Healthcare Architecture
  - Residential Design
- Service delivery process
- CTA section

### Portfolio (`/portfolio/`)
- Featured projects grid
- Project cards with category, location, and year
- Statistics section
- CTA section

### Contact (`/contact/`)
- Contact form with validation
- Office information
- Icon Cloud technology showcase
- FAQ section
- Business hours

## Customization

### Changing Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  malachite: {
    // Update color values here
  }
}
```

### Adding New Pages

1. Create a new folder in `app/` directory
2. Add a `page.tsx` file
3. Update navigation in `components/Navbar.tsx`

### Modifying Components

All reusable components are in:
- `components/` - Layout components (Navbar, Footer)
- `components/ui/` - UI effect components

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

- Static site generation for fast loading
- Optimized images (unoptimized for static export)
- CSS-in-JS with Tailwind for minimal CSS
- Lazy loading for animations
- Tree-shaking for unused code

## Deployment

The website is configured for static export and can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

Simply upload the `out` directory after running `npm run build`.

## Troubleshooting

### Issue: Dependencies not installing
**Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again.

### Issue: Build errors
**Solution**: Ensure all imports are correct and TypeScript types are properly defined.

### Issue: Animations not working
**Solution**: Check that `framer-motion` and other animation dependencies are installed.

## Support

For questions or issues:
- Email: projects@nexusarchitects.com
- Phone: +91-9855790931

---

**Built with care using Next.js 14, TypeScript, and Tailwind CSS**
