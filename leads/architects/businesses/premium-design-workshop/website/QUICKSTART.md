# Quick Start Guide - Premium Design Workshop Website

Get the website running in 3 simple steps!

## Prerequisites

- **Node.js** 18.0 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)

Check your versions:
```bash
node --version  # Should be 18.0 or higher
npm --version   # Should be 6.0 or higher
```

---

## Installation & Setup

### Step 1: Install Dependencies

Open your terminal in the `website` directory and run:

```bash
npm install
```

This will install all required packages (~5-10 minutes on first run).

### Step 2: Run Development Server

```bash
npm run dev
```

You should see:
```
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### Step 3: Open in Browser

Visit **http://localhost:3000** in your web browser.

The website should now be running! 🎉

---

## Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized static version in the `out` folder.

---

## Project Structure Overview

```
website/
├── app/              ← Your pages (Home, About, Services, Portfolio, Contact)
├── components/       ← Reusable components (Navbar, Footer, UI)
├── lib/             ← Utility functions
├── public/          ← Static files (images, favicon)
└── package.json     ← Dependencies
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Preview production build |
| `npm run lint` | Check code quality |

---

## Common Issues & Solutions

### Issue: Port 3000 already in use
**Solution**: Stop other apps using port 3000, or use a different port:
```bash
npm run dev -- -p 3001
```

### Issue: Module not found errors
**Solution**: Delete `node_modules` and reinstall:
```bash
rm -rf node_modules
npm install
```

### Issue: ESLint errors
**Solution**: Run the linter and fix automatically:
```bash
npm run lint -- --fix
```

---

## Making Changes

### Edit Content
- **Home page**: `app/page.tsx`
- **About page**: `app/about/page.tsx`
- **Services page**: `app/services/page.tsx`
- **Portfolio page**: `app/portfolio/page.tsx`
- **Contact page**: `app/contact/page.tsx`

### Edit Navigation
- **Navbar**: `components/Navbar.tsx`
- **Footer**: `components/Footer.tsx`

### Edit Colors
- **Tailwind config**: `tailwind.config.ts`
- Look for `glaucous` color definitions

### Edit Fonts
- **Layout**: `app/layout.tsx`
- Update Google Fonts imports

---

## Deployment

### Option 1: Netlify (Recommended)
1. Run `npm run build`
2. Drag the `out` folder to [Netlify Drop](https://app.netlify.com/drop)
3. Done! Your site is live.

### Option 2: Vercel
1. Push code to GitHub
2. Import repository on [Vercel](https://vercel.com)
3. Deploy automatically

### Option 3: GitHub Pages
1. Run `npm run build`
2. Push `out` folder to `gh-pages` branch
3. Enable GitHub Pages in repository settings

---

## Need Help?

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)

### Check the Files
- `README.md` - Full project documentation
- `IMPLEMENTATION_REPORT.md` - Detailed technical report

---

## What's Included

✅ **5 Pages**: Home, About, Services, Portfolio, Contact
✅ **3 Custom Animations**: Background Paths, Pulse Beams, Animated Tooltip
✅ **Responsive Design**: Works on all devices
✅ **Modern Stack**: Next.js 14, TypeScript, Tailwind CSS
✅ **Production Ready**: Optimized and fast

---

**Happy Coding! 🚀**

For questions or issues, refer to the README.md or IMPLEMENTATION_REPORT.md files.
