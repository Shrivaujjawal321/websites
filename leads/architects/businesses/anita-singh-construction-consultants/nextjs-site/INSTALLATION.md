# Installation Guide
## Anita Singh Construction Consultants - Next.js Website

Follow these steps to set up and run the website locally.

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
  - Download from: https://nodejs.org/
  - Verify: `node --version`

- **npm** (v9.0.0 or higher) or **yarn** (v1.22.0 or higher)
  - npm comes with Node.js
  - Verify: `npm --version`

---

## Step 1: Navigate to Project Directory

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\anita-singh-construction-consultants\nextjs-site"
```

---

## Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- And other dependencies

**Expected time**: 2-5 minutes depending on internet speed

---

## Step 3: Run Development Server

Start the development server:

```bash
npm run dev
```

The server will start on **http://localhost:3000**

You should see:
```
  ▲ Next.js 14.2.5
  - Local:        http://localhost:3000
  - Environments: .env

 ✓ Ready in 2.5s
```

---

## Step 4: View the Website

Open your browser and navigate to:

**http://localhost:3000**

You should see the beautiful animated homepage with:
- Animated grid pattern background
- Orange and indigo gradient hero text
- Smooth animations and transitions

---

## Step 5: Test All Pages

Navigate through all pages to ensure everything works:

1. **Home** - http://localhost:3000/
2. **About** - http://localhost:3000/about/
3. **Services** - http://localhost:3000/services/
4. **Portfolio** - http://localhost:3000/portfolio/
5. **Contact** - http://localhost:3000/contact/

---

## Step 6: Build for Production

When ready to deploy, create a production build:

```bash
npm run build
```

This will:
1. Compile TypeScript
2. Optimize CSS with Tailwind
3. Bundle JavaScript
4. Generate static HTML files
5. Optimize images

Output will be in the `out/` directory.

**Expected time**: 1-3 minutes

---

## Troubleshooting

### Issue: Port 3000 already in use

**Solution**: Use a different port
```bash
npm run dev -- -p 3001
```

### Issue: Module not found errors

**Solution**: Delete node_modules and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript errors

**Solution**: Ensure TypeScript is installed
```bash
npm install --save-dev typescript @types/react @types/node
```

### Issue: Images not loading

**Solution**: Verify images exist in public/images/
```bash
ls public/images/
```

Should show:
- about-hero.png
- hero-bg.png
- project-1.png
- project-2.png
- project-3.png
- project-4.png

### Issue: Build fails

**Solution**: Check for syntax errors
```bash
npm run lint
```

---

## Development Tips

### Hot Reload
Changes to code will automatically reload in the browser. No need to restart the server.

### Tailwind IntelliSense
Install the "Tailwind CSS IntelliSense" extension in VS Code for autocomplete.

### TypeScript Checking
Run TypeScript type checking:
```bash
npx tsc --noEmit
```

### Linting
Check for code quality issues:
```bash
npm run lint
```

---

## Project Scripts

Available npm scripts:

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server (not needed for static export)
npm run lint      # Run ESLint
npm run export    # Build and export static site
```

---

## Verification Checklist

After installation, verify the following:

- [ ] Development server starts without errors
- [ ] Homepage loads with animated grid pattern
- [ ] All 5 pages are accessible
- [ ] Navigation menu works (desktop and mobile)
- [ ] Images load correctly
- [ ] Animations are smooth
- [ ] No console errors in browser
- [ ] Mobile responsive design works
- [ ] Production build completes successfully

---

## File Structure Overview

```
nextjs-site/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI components
│   ├── navbar.tsx        # Navigation
│   └── footer.tsx        # Footer
├── lib/                  # Utilities
│   └── utils.ts
├── public/               # Static assets
│   └── images/          # Project images
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── tailwind.config.ts    # Tailwind config
└── next.config.js        # Next.js config
```

---

## Need Help?

### Documentation
- **Next.js**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/

### Common Issues
- Check that all dependencies are installed: `npm list`
- Ensure Node.js version is 18+: `node --version`
- Clear Next.js cache: `rm -rf .next`

---

## Success!

If you can see the website running at http://localhost:3000 with all animations working, you're all set! 🎉

The website features:
- ✨ Animated grid patterns
- 🎨 Orange and indigo color scheme
- 📱 Fully responsive design
- ⚡ Fast static site generation
- ♿ Accessible (WCAG AA)

Next step: Build for production with `npm run build`
