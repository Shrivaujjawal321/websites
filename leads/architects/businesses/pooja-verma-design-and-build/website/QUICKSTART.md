# Quick Start Guide

## Getting the Website Running in 3 Steps

### Step 1: Install Dependencies
Open your terminal and navigate to the website directory, then run:

```bash
npm install
```

This will install all required packages:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Simplex Noise
- Lucide React Icons
- And all other dependencies

### Step 2: Start Development Server
Once installation is complete, start the development server:

```bash
npm run dev
```

You should see output similar to:
```
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### Step 3: Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000) in your web browser.

You should see the Pooja Verma Design & Build website with:
- Animated Vortex hero section
- Sepia color theme throughout
- All 5 pages working (Home, About, Services, Portfolio, Contact)

---

## Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates a static export in the `out/` directory that you can deploy to any static hosting service.

---

## Project Structure Overview

```
website/
├── app/                   # All pages (Next.js App Router)
│   ├── page.tsx          # Home page
│   ├── about/            # About page
│   ├── services/         # Services page
│   ├── portfolio/        # Portfolio page
│   └── contact/          # Contact page
├── components/            # Reusable components
│   ├── Navbar.tsx        # Navigation
│   ├── Footer.tsx        # Footer
│   └── ui/               # Advanced UI components
├── lib/                  # Utilities
└── public/               # Static files
```

---

## Key Features to Explore

1. **Vortex Animation** (Home page hero)
   - 500 animated particles
   - Sepia color palette
   - Responsive to screen size

2. **Animated Tooltips** (Home page team section)
   - Hover over team member images
   - Spring physics animations
   - Smooth rotations

3. **Grid Patterns** (Multiple pages)
   - Subtle animated backgrounds
   - Adds visual depth
   - Performance optimized

4. **Sepia Color Theme**
   - Warm vintage brown tones
   - #704214 primary color
   - Cohesive throughout

---

## Troubleshooting

### Port 3000 Already in Use?
```bash
npm run dev -- -p 3001
```

### Module Not Found Errors?
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors?
Make sure you're using Node.js 18+:
```bash
node --version
```

---

## Next Steps

- Customize content in each page component
- Add your own images to the `public/` folder
- Modify colors in `tailwind.config.ts`
- Update business information in components

---

## Need Help?

Check out:
- `README.md` for full documentation
- `IMPLEMENTATION_SUMMARY.md` for what was built
- Next.js docs: https://nextjs.org/docs
- Tailwind CSS docs: https://tailwindcss.com/docs

---

**Enjoy your new website!**
