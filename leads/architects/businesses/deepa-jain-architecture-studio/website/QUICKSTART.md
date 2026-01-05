# Quick Start Guide - Deepa Jain Architecture Studio Website

## Installation & Setup

### 1. Navigate to the website directory
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\deepa-jain-architecture-studio\website"
```

### 2. Install dependencies
```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- Tailwind CSS
- Framer Motion
- Three.js
- Lucide React (icons)
- And more...

### 3. Run the development server
```bash
npm run dev
```

Open your browser and visit: **http://localhost:3000**

You should see the homepage with the Vortex particle effect!

---

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server on port 3000 with hot-reload.

### Production Build
```bash
npm run build
```
Creates an optimized production build in the `out/` directory.

### Start Production Server
```bash
npm start
```
Serves the production build (after running `npm run build`).

### Lint
```bash
npm run lint
```
Runs ESLint to check for code issues.

---

## Project Structure Overview

```
website/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout (fonts, navbar, footer)
│   ├── globals.css        # Global styles
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
│
├── components/            # React components
│   ├── Navbar.tsx        # Navigation component
│   ├── Footer.tsx        # Footer component
│   └── ui/               # UI components
│       ├── vortex.tsx
│       ├── animated-grid.tsx
│       ├── project-card.tsx
│       └── service-card.tsx
│
├── lib/                   # Utility functions
│   └── utils.ts
│
├── public/               # Static assets
│   └── images/          # Project images (replace SVG placeholders)
│
├── tailwind.config.ts   # Tailwind customization
├── next.config.js       # Next.js configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

---

## Pages

1. **Home** (`/`) - Hero with Vortex effect, featured projects, services overview
2. **About** (`/about/`) - Firm story, philosophy, milestones, awards
3. **Services** (`/services/`) - Detailed service descriptions and process
4. **Portfolio** (`/portfolio/`) - Project showcase with filtering
5. **Contact** (`/contact/`) - Contact form and information

---

## Key Features

### Design
- **Rust/Terracotta Orange** color scheme
- **Yeseva One** + **Josefin Sans** typography
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions

### Components
- **Vortex**: Particle effect on homepage hero
- **Animated Grid**: Background effect on other pages
- **Project Cards**: Hover effects and overlays
- **Responsive Navbar**: Scroll-based styling, mobile menu
- **Footer**: Comprehensive information layout

### Technical
- Next.js 14 with App Router
- Static export (`output: 'export'`)
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations

---

## Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  rust: {
    500: '#dc5f47', // Change this
  }
}
```

### Modify Content
Edit the page files in `app/`:
- `app/page.tsx` - Homepage
- `app/about/page.tsx` - About page
- etc.

### Replace Images
1. Add your images to `public/images/`
2. Name them: `project-1.jpg`, `project-2.jpg`, etc.
3. Recommended size: 800x600px or larger

### Adjust Animations
Edit component properties:
- Vortex: `particleCount`, `baseHue`, `baseSpeed`
- AnimatedGrid: `maxOpacity`, `duration`

---

## Deployment

### Build for Production
```bash
npm run build
```

This creates static HTML/CSS/JS files in the `out/` directory.

### Deploy to Hosting
Upload the `out/` directory to:
- **Netlify**: Drag & drop the `out` folder
- **Vercel**: Connect Git repo and deploy
- **GitHub Pages**: Push `out/` to gh-pages branch
- **Web Server**: Upload via FTP/SFTP

---

## Common Issues

### Port 3000 is already in use
```bash
npm run dev -- -p 3001
```

### Build errors
```bash
# Clear cache and reinstall
rm -rf .next out node_modules
npm install
npm run build
```

### Images not showing
- Check that images are in `public/images/`
- Verify file names match references in code
- Ensure images are in the correct format (JPEG, PNG, WebP)

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers

---

## Getting Help

1. Check `IMPLEMENTATION_REPORT.md` for detailed documentation
2. Review `README.md` for project overview
3. Inspect component files for inline comments
4. Refer to [Next.js Documentation](https://nextjs.org/docs)
5. Check [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

## Next Steps

1. ✅ **Install dependencies** - `npm install`
2. ✅ **Start dev server** - `npm run dev`
3. 📝 **Replace placeholder images** with actual project photos
4. ✏️ **Customize content** if needed
5. 🎨 **Adjust colors/typography** to match brand
6. 🚀 **Build and deploy** to production

---

**Enjoy your new website!** 🎉

For questions or issues, refer to the comprehensive `IMPLEMENTATION_REPORT.md`.
