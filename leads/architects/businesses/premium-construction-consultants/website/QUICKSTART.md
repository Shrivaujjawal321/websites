# Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

This will install all required packages:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js & React Three Fiber
- And all other dependencies

### 2. Run Development Server
```bash
npm run dev
```

Open your browser and visit: **http://localhost:3000**

You should see the Premium Construction Consultants homepage with:
- Animated background paths
- Interactive service cards with Canvas Reveal effects
- Smooth animations throughout

### 3. Build for Production
```bash
npm run build
```

This creates a static export in the `out/` directory that can be deployed to any static hosting service.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build static export
- `npm start` - Start production server (after build)
- `npm run lint` - Run ESLint

## Project Pages

Once running, you can navigate to:
- **Home**: http://localhost:3000/
- **About**: http://localhost:3000/about/
- **Services**: http://localhost:3000/services/
- **Portfolio**: http://localhost:3000/portfolio/
- **Contact**: http://localhost:3000/contact/

## Key Features to Explore

### Home Page
- Background Paths animation on hero section
- Canvas Reveal effect on service cards (hover over them!)
- Pulse Beams in the CTA section
- Client testimonials carousel

### Portfolio Page
- Filter projects by category
- Hover effects on project cards
- Responsive grid layout

### Contact Page
- Functional contact form
- Business information cards
- Interactive elements

## Customization

### Colors
Edit `tailwind.config.ts` to modify the Indanthrone color palette:
```typescript
colors: {
  indanthrone: {
    DEFAULT: "#234F78",
    dark: "#152F49",
    light: "#5A8AB5",
    // ... more shades
  }
}
```

### Fonts
Edit `app/layout.tsx` to change fonts:
```typescript
import { Spectral, Assistant } from "next/font/google";
```

### Content
Update page content in:
- `app/page.tsx` - Home page
- `app/about/page.tsx` - About page
- `app/services/page.tsx` - Services page
- `app/portfolio/page.tsx` - Portfolio page
- `app/contact/page.tsx` - Contact page

## Deployment

### Static Hosting (Recommended)
1. Run `npm run build`
2. Upload the `out/` folder to:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting service

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```

Follow the prompts and your site will be live!

## Troubleshooting

### Issue: "Module not found"
**Solution**: Run `npm install` again

### Issue: Three.js canvas not showing
**Solution**: Check browser console for WebGL support. Most modern browsers support WebGL.

### Issue: Animations not working
**Solution**: Clear browser cache and reload

### Issue: Build fails
**Solution**:
1. Delete `node_modules` and `.next` folders
2. Run `npm install` again
3. Run `npm run build`

## Support

For issues or questions about the codebase:
1. Check the README.md for detailed documentation
2. Review PROJECT_SUMMARY.md for component details
3. Inspect component files in `components/ui/` for implementation

## Next Steps

1. Replace stock images with real project photos
2. Update business information if needed
3. Connect contact form to email service
4. Add Google Analytics
5. Customize content to match brand voice

---

**Ready to deploy?** Run `npm run build` and upload the `out/` folder!
