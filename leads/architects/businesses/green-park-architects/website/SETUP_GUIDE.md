# Green Park Architects - Setup Guide

## Quick Start

Follow these steps to get the website running locally:

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm package manager

### Installation Steps

#### 1. Navigate to Project Directory

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\green-park-architects\website"
```

#### 2. Install Dependencies

Choose one of the following:

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

This will install all required packages:
- next (14.2.0)
- react & react-dom (18.2.0)
- typescript (5.3.0)
- tailwindcss (3.4.0)
- framer-motion (11.0.0)
- three & @react-three/fiber
- lucide-react (icons)
- clsx & tailwind-merge (utilities)

#### 3. Run Development Server

```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

The development server will start at: **http://localhost:3000**

#### 4. View the Website

Open your browser and navigate to:
```
http://localhost:3000
```

You should see the Green Park Architects homepage with the Canvas Reveal effect!

---

## Build for Production

### Static Export

This project is configured for static export, making it easy to deploy anywhere:

```bash
# Build the static site
npm run build

# This creates an 'out' directory with static files
```

### Test Production Build Locally

To test the production build locally, you can use a static server:

```bash
# Install serve globally (one-time)
npm install -g serve

# Serve the static files
serve out
```

---

## Project Structure Overview

```
website/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage (Canvas Reveal hero)
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page (Animated Grid)
│   ├── contact/           # Contact page (Pulse Beams)
│   ├── layout.tsx         # Root layout with Navbar/Footer
│   └── globals.css        # Global styles
│
├── components/            # React components
│   ├── navbar.tsx         # Navigation component
│   ├── footer.tsx         # Footer component
│   └── ui/                # Special UI components
│       ├── canvas-reveal-effect.tsx
│       ├── animated-grid-pattern.tsx
│       └── pulse-beams.tsx
│
├── lib/                   # Utilities
│   └── utils.ts           # cn() function
│
├── public/                # Static assets
│
└── Configuration files:
    ├── package.json
    ├── next.config.js
    ├── tailwind.config.ts
    ├── tsconfig.json
    └── postcss.config.js
```

---

## Key Features to Test

### 1. Homepage
- **Canvas Reveal Effect**: Hover over the hero section to see animated dots
- **Smooth Animations**: Scroll to see staggered reveals
- **Statistics Counter**: Watch numbers count up when scrolling into view

### 2. About Page
- **Company Story**: Timeline and achievements
- **Core Values**: Icon cards with hover effects
- **Design Philosophy**: Dark section with branded styling

### 3. Services Page
- **Service Details**: 4 main specializations with images
- **Process Timeline**: Step-by-step design process
- **Alternating Layout**: Images alternate left/right

### 4. Portfolio Page
- **Animated Grid Hero**: Pulsing dots background pattern
- **Category Filter**: Click to filter projects by type
- **Project Cards**: 12 sample projects with hover effects

### 5. Contact Page
- **Pulse Beams Hero**: Animated connection beams
- **Contact Form**: Full form with validation
- **Google Maps**: Embedded map location
- **Contact Cards**: Phone, email, address, hours

---

## Color Scheme Reference

The website uses a custom coral/peach color palette:

```css
/* Primary Colors */
--coral: #ff7f50
--peach: #ffcba4
--dark: #2d1f1a

/* In Tailwind */
bg-coral          /* Coral background */
text-coral        /* Coral text */
bg-peach          /* Peach background */
text-dark-900     /* Dark text */
```

---

## Typography

Two custom Google Fonts are used:

- **Raleway**: Headings (h1, h2, h3, etc.)
  - Use class: `font-heading`

- **Nunito**: Body text and paragraphs
  - Use class: `font-body`

---

## Responsive Breakpoints

Tailwind breakpoints used:

- **sm**: 640px (mobile)
- **md**: 768px (tablet)
- **lg**: 1024px (desktop)
- **xl**: 1280px (large desktop)

Test the site at different screen sizes to see responsive design.

---

## Common Issues & Solutions

### Issue: "Module not found" errors

**Solution**: Make sure all dependencies are installed:
```bash
npm install
```

### Issue: Port 3000 already in use

**Solution**: Kill the process or use a different port:
```bash
# Use different port
PORT=3001 npm run dev

# Or kill existing process on Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: TypeScript errors

**Solution**: Ensure TypeScript is installed:
```bash
npm install --save-dev typescript @types/react @types/node
```

### Issue: Build fails

**Solution**: Clear Next.js cache:
```bash
rm -rf .next
npm run build
```

---

## Performance Tips

### Development Mode
- Hot reload is enabled - changes appear instantly
- Source maps are included for debugging
- Some optimizations are disabled for faster rebuilds

### Production Build
- All assets are minified
- Code is tree-shaken (unused code removed)
- Images should be optimized before deployment
- Static export creates pure HTML/CSS/JS files

---

## Browser Testing Checklist

Test the website in:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile Chrome (Android)
- ✅ Mobile Safari (iOS)

---

## Deployment Options

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Option 2: Netlify

1. Build the site: `npm run build`
2. Drag the `out` folder to Netlify drop zone
3. Done!

### Option 3: GitHub Pages

1. Build: `npm run build`
2. Push `out` folder to gh-pages branch
3. Enable GitHub Pages in repo settings

### Option 4: Traditional Web Host

1. Build: `npm run build`
2. Upload entire `out` folder via FTP
3. Point domain to the folder

---

## Environment Variables

Currently, no environment variables are required. If you need to add them:

1. Create `.env.local` file in root
2. Add variables: `NEXT_PUBLIC_API_URL=...`
3. Access in code: `process.env.NEXT_PUBLIC_API_URL`

---

## Updating Content

### Change Business Information

Edit files in:
- `app/contact/page.tsx` - Contact details
- `components/footer.tsx` - Footer contact info
- `app/about/page.tsx` - Company story and stats

### Add New Projects

Edit `app/portfolio/page.tsx`:
```tsx
const projects = [
  {
    title: "New Project",
    location: "Location",
    category: "residential",
    categoryLabel: "Residential",
    year: "2025",
    award: false,
    description: "...",
    image: "https://...",
  },
  // ... add more
];
```

### Update Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  coral: {
    DEFAULT: '#ff7f50', // Change this
    // ...
  },
}
```

---

## Need Help?

- **Documentation**: Check PROJECT_SUMMARY.md
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind Docs**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/

---

## Next Steps

After setup, consider:

1. ✅ Replace placeholder images with actual project photos
2. ✅ Update contact email to real business email
3. ✅ Configure Google Maps with actual office location
4. ✅ Set up contact form backend (FormSpree, EmailJS, etc.)
5. ✅ Add Google Analytics tracking
6. ✅ Set up SEO metadata for each page
7. ✅ Test on real devices
8. ✅ Deploy to production!

---

**Ready to build something amazing!**
