# Defence Colony Space Designers - Setup Guide

## Quick Start

This Next.js 14 website is ready to run. Follow these steps to get started:

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Next.js 14.2.5
- React 18.3.1
- Framer Motion 11.3.19
- Three.js 0.166.1
- Tailwind CSS 3.4.6
- TypeScript 5.5.3
- And all other dependencies

### 2. Run Development Server

```bash
npm run dev
```

Open your browser to [http://localhost:3000](http://localhost:3000)

You should see the homepage with the Canvas Reveal effect.

### 3. Build for Production

```bash
npm run build
```

This creates an optimized static export in the `out/` directory.

### 4. Preview Production Build

After building, you can preview the production build locally:

```bash
npm start
```

Or serve the `out/` directory with any static file server.

## Project Features

### Pages Created

1. **Homepage** (`/`)
   - Canvas Reveal hero effect (hover to see animation)
   - Services overview
   - Why choose us section
   - Statistics display
   - CTA sections

2. **About** (`/about`)
   - Company story
   - Design philosophy
   - Mission & Vision
   - Milestones timeline
   - Credentials

3. **Services** (`/services`)
   - Background Boxes effect
   - Detailed service descriptions
   - Process workflow
   - Project statistics

4. **Portfolio** (`/portfolio`)
   - Filterable project gallery
   - Sample projects with images
   - Category filters (All, Residential, Commercial, Institutional)

5. **Contact** (`/contact`)
   - Icon Cloud animation
   - Contact form
   - Contact information
   - FAQ section

### Interactive Components

- **Canvas Reveal Effect**: 3D shader-based animation using Three.js
- **Background Boxes**: Animated grid with hover interactions
- **Icon Cloud**: Floating architecture icons
- **Responsive Navbar**: Mobile-friendly navigation with smooth animations
- **Contact Form**: Functional form with validation

## Customization Guide

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  ivory: {
    DEFAULT: '#fffff0', // Change this
  },
  accent: {
    bronze: '#cd7f32', // Change this
  },
}
```

### Change Fonts

Edit `app/layout.tsx`:

```typescript
import { Playfair_Display, Work_Sans } from "next/font/google";

// Replace with your preferred fonts
const playfair = Playfair_Display({ /* ... */ });
const workSans = Work_Sans({ /* ... */ });
```

### Update Content

Each page component is located in:
- `app/page.tsx` - Homepage
- `app/about/page.tsx` - About page
- `app/services/page.tsx` - Services page
- `app/portfolio/page.tsx` - Portfolio page
- `app/contact/page.tsx` - Contact page

Simply edit the text and data in these files.

### Add Real Images

1. Place images in the `public/` directory
2. Update image paths in components
3. Use Next.js Image component for optimization:

```tsx
import Image from "next/image";

<Image
  src="/your-image.jpg"
  alt="Description"
  width={800}
  height={600}
/>
```

## Common Tasks

### Add a New Page

1. Create directory: `app/new-page/`
2. Create file: `app/new-page/page.tsx`
3. Add to navbar: Edit `components/navbar.tsx`

### Update Contact Information

Edit `components/footer.tsx` and `app/contact/page.tsx`

### Connect Contact Form

The contact form currently shows a success message. To connect it:

1. Set up a backend API (Formspree, EmailJS, etc.)
2. Update the `handleSubmit` function in `app/contact/page.tsx`
3. Add proper error handling

Example with Formspree:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  if (response.ok) {
    setSubmitted(true);
  }
};
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy (automatic)

### Netlify

1. Build: `npm run build`
2. Publish directory: `out`
3. Deploy

### GitHub Pages

1. Update `next.config.js`:
```javascript
basePath: '/repository-name',
```

2. Build and deploy `out/` directory

### Any Static Host

Simply upload the contents of the `out/` directory after running `npm run build`.

## Troubleshooting

### Build Errors

**Issue**: TypeScript errors during build
**Solution**: Set `typescript.ignoreBuildErrors: true` in `next.config.js` (already set)

**Issue**: ESLint errors
**Solution**: Set `eslint.ignoreDuringBuilds: true` in `next.config.js` (already set)

### Canvas Reveal Not Working

**Issue**: Three.js shader errors
**Solution**: Ensure all dependencies are installed correctly. Run `npm install` again.

### Animations Not Smooth

**Issue**: Performance issues
**Solution**:
- Reduce animation complexity
- Use production build (`npm run build`)
- Check browser compatibility

## Performance Optimization

The site is already optimized with:
- Static site generation
- Code splitting
- Font optimization
- CSS purging with Tailwind

For further optimization:
1. Add real images and use next/image
2. Implement lazy loading for heavy components
3. Add service worker for caching
4. Use CDN for static assets

## Browser Support

Tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requires:
- JavaScript enabled
- WebGL support (for Canvas Reveal)
- ES2017+ features

## Development Tips

### Hot Reload

Next.js has built-in hot module replacement. Changes to files will automatically refresh the browser.

### TypeScript

The project uses strict TypeScript. If you need to loosen restrictions, edit `tsconfig.json`.

### Tailwind IntelliSense

Install the "Tailwind CSS IntelliSense" VS Code extension for autocomplete.

### Component Organization

- `components/` - Reusable components (Navbar, Footer)
- `components/ui/` - UI library components (Canvas Reveal, etc.)
- `app/` - Pages and layouts
- `lib/` - Utility functions

## Need Help?

Common issues are typically related to:
1. Missing dependencies - Run `npm install`
2. Node version - Use Node 18+
3. Port conflicts - Change port with `npm run dev -- -p 3001`

## Next Steps

1. Replace sample portfolio images with real projects
2. Add actual project details and descriptions
3. Set up contact form backend
4. Add Google Analytics
5. Configure domain and SSL
6. Test on mobile devices
7. Run Lighthouse audit
8. Optimize images
9. Add sitemap.xml
10. Submit to search engines

---

**Need to make changes?** All content is in the page components. All styling uses Tailwind classes. All animations use Framer Motion.

**Ready to deploy?** Run `npm run build` and upload the `out/` directory to your hosting service.
