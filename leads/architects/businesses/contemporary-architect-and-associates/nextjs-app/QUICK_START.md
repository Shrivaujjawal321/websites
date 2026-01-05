# Quick Start Guide

## Get Started in 3 Steps

### 1. Install Dependencies
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\contemporary-architect-and-associates\nextjs-app"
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
The static site will be generated in the `out/` directory.

---

## Available Commands

```bash
npm run dev          # Start development server
npm run build        # Build production site
npm start            # Preview production build
npm run lint         # Run ESLint
```

---

## Project Structure

```
nextjs-app/
├── src/
│   ├── app/              # Pages (Home, About, Services, Portfolio, Contact)
│   ├── components/       # Reusable components (Navbar, Footer, UI)
│   └── lib/             # Utilities
├── public/images/        # All images
└── Configuration files
```

---

## Design System Quick Reference

### Colors
- **Pewter**: `bg-pewter-500`, `text-pewter-700`
- **Silver**: `bg-silver-100`, `text-silver-500`
- **Black**: `bg-black`, `text-black`

### Typography
- **Headings**: Use `font-heading` class (Abril Fatface)
- **Body**: Use `font-body` class (Roboto Slab)

### Components
- **Vortex**: Particle animation for hero sections
- **Background Boxes**: Grid animation for headers

---

## Key Features

✓ 5 Complete Pages
✓ Responsive Design
✓ Smooth Animations
✓ Static Export Ready
✓ SEO Friendly
✓ Modern UI Components

---

## Customization

### Update Content
Edit the page files in `src/app/`:
- `page.tsx` - Home
- `about/page.tsx` - About
- `services/page.tsx` - Services
- `portfolio/page.tsx` - Portfolio
- `contact/page.tsx` - Contact

### Update Images
Replace images in `public/images/`

### Update Colors
Modify `tailwind.config.ts`

### Update Fonts
Change imports in `src/app/layout.tsx`

---

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Other Options
- Netlify: Drag `out/` folder
- GitHub Pages: Upload `out/` contents
- Any static host: Upload `out/` folder

---

## Need Help?

- Check `README.md` for detailed documentation
- Review `PROJECT_REPORT.md` for complete project details
- Visit [Next.js Docs](https://nextjs.org/docs)

---

**Ready to go!** Start development with `npm run dev`
