# Quick Start Guide - Modern Planning Studio Website

## Getting Started in 3 Steps

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React & React DOM
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js & React Three Fiber
- Lucide React (icons)

### Step 2: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### Step 3: Build for Production

```bash
npm run build
```

This creates an optimized static export in the `/out` directory ready for deployment.

## Project Features

### Pages
- **Home** (`/`) - Hero with Canvas Reveal, services, stats, projects
- **About** (`/about`) - Company story, values, team with Pulse Beams & Animated Tooltip
- **Services** (`/services`) - Detailed service descriptions and process
- **Portfolio** (`/portfolio`) - Filterable project gallery
- **Contact** (`/contact`) - Contact form and information

### Design Highlights
- Navy/Midnight color scheme (#000080, #191970)
- Crete Round (headings) + Varela Round (body) typography
- Advanced animations and interactions
- Fully responsive design
- Optimized for performance

## Common Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Preview production build
npm run lint         # Run ESLint

# Clean install (if issues)
rm -rf node_modules package-lock.json
npm install
```

## Customization Tips

### Update Colors
Edit `tailwind.config.ts` to change the color scheme:
```typescript
colors: {
  navy: { DEFAULT: "#000080" },
  midnight: { DEFAULT: "#191970" },
  // ... your colors
}
```

### Change Content
Edit page files in the `app/` directory:
- `app/page.tsx` - Home page
- `app/about/page.tsx` - About page
- etc.

### Add Images
Place images in `public/images/` directory and reference them:
```tsx
<img src="/images/your-image.jpg" alt="Description" />
```

### Modify Components
Edit components in `components/` directory for global changes:
- `components/navbar.tsx` - Navigation menu
- `components/footer.tsx` - Footer
- `components/ui/` - Reusable UI components

## Deployment

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Vercel auto-detects Next.js and deploys

### Deploy to Netlify
1. Run `npm run build`
2. Upload the `/out` directory to Netlify
3. Configure custom domain

### Deploy to Any Static Host
1. Run `npm run build`
2. Upload contents of `/out` directory
3. Configure web server to serve static files

## Business Information

All business details are already integrated:
- **Name**: Modern Planning Studio
- **Location**: Malviya Nagar, Delhi NCR
- **Phone**: +91-11-32377609, +91-9873458557
- **Email**: contact@modernplannings@gmail.com
- **Services**: Healthcare, Interior, Urban Planning, Commercial

## Need Help?

- Check `README.md` for detailed documentation
- Review `IMPLEMENTATION_REPORT.md` for technical details
- Visit [Next.js Documentation](https://nextjs.org/docs)
- Visit [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

---

**Ready to go!** Run `npm install && npm run dev` to start building.
