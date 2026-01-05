# Quick Start Guide - Saket Design Associates Website

## Installation & Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

### Step 3: Build for Production
```bash
npm run build
```

Static files will be in the `out/` directory.

## Project Structure Overview

```
website/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home (Background Boxes)
│   ├── about/page.tsx     # About (Animated Tooltips)
│   ├── services/page.tsx  # Services
│   ├── portfolio/page.tsx # Portfolio
│   ├── contact/page.tsx   # Contact (Background Paths)
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI components
│   │   ├── animated-tooltip.tsx
│   │   ├── background-boxes.tsx
│   │   ├── background-paths.tsx
│   │   └── button.tsx
│   ├── Navbar.tsx        # Navigation
│   └── Footer.tsx        # Footer
├── lib/
│   └── utils.ts          # Utilities
└── public/               # Static assets
```

## Key Features

### 🎨 Design System
- **Colors**: Gamboge (#E49B0F, #A87009, #F4C14E)
- **Fonts**: Abril Fatface (headings), Maven Pro (body)

### ✨ UI Components
1. **Background Boxes** - Animated grid on homepage
2. **Animated Tooltip** - Team showcase on about page
3. **Background Paths** - SVG animations on contact page

### 📱 Pages
- **Home**: Hero, Services, Stats, Testimonials, CTA
- **About**: Story, Team, Values, Vision & Mission
- **Services**: 6 Services, Process, Why Choose Us
- **Portfolio**: 9 Projects with filtering
- **Contact**: Form, Info Cards, FAQ

## Customization

### Update Business Info
Edit these files:
- `components/Footer.tsx` - Contact details
- `app/contact/page.tsx` - Contact form, info
- `app/about/page.tsx` - Team members, story
- `app/layout.tsx` - Site metadata

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: "#E49B0F", // Change this
    dark: "#A87009",
    light: "#F4C14E",
  },
}
```

### Update Content
- Services: `app/services/page.tsx`
- Projects: `app/portfolio/page.tsx`
- Team: `app/about/page.tsx`
- Testimonials: `app/page.tsx`

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Run production build
npm run lint     # Run ESLint
```

## Deployment

### Option 1: Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```

### Option 2: Netlify
1. Connect your Git repository
2. Build command: `npm run build`
3. Publish directory: `out`

### Option 3: Any Static Host
Upload the `out/` directory to:
- GitHub Pages
- AWS S3
- Firebase Hosting
- Cloudflare Pages

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Tech Stack
- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Support
See `README.md` for detailed documentation.
See `PROJECT_SUMMARY.md` for full project overview.

## License
© 2025 Saket Design Associates
