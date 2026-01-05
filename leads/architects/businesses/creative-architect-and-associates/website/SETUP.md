# Setup Guide - Creative Architect & Associates

## Quick Start

Follow these steps to get the website running:

### 1. Install Dependencies

```bash
npm install
```

This will install:
- Next.js 14.2.18
- React 18.3.1
- TypeScript 5
- Tailwind CSS 3.4.17
- All necessary development dependencies

### 2. Run Development Server

```bash
npm run dev
```

The website will be available at: **http://localhost:3000**

### 3. Build for Production

```bash
npm run build
```

This creates a static export in the `out/` directory that can be deployed to any static hosting service.

## Project Features

### Design System
- **Color Scheme**: Peacock Teal (#008b9c primary)
- **Typography**:
  - Headings: Archivo (Google Fonts)
  - Body: Mukta (Google Fonts)
- **Components**: Background Boxes, Animated Tooltips
- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS

### Pages
1. **Home** (`/`) - Hero, services, projects, stats, CTA
2. **About** (`/about`) - Company story, credentials, values, team
3. **Services** (`/services`) - 4 services with detailed info
4. **Portfolio** (`/portfolio`) - Project showcase
5. **Contact** (`/contact`) - Contact form and info

### Components
- `Navbar` - Responsive navigation with mobile menu
- `Footer` - Multi-column footer with links
- `BackgroundBoxes` - Animated floating boxes
- `AnimatedTooltip` - Hover tooltips with animations

## File Structure

```
website/
├── app/                     # Next.js App Router
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   ├── portfolio/          # Portfolio page
│   ├── services/           # Services page
│   ├── globals.css         # Global styles + animations
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/             # Reusable React components
│   ├── AnimatedTooltip.tsx
│   ├── BackgroundBoxes.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── public/
│   └── images/            # All images (7 PNG files)
├── next.config.js         # Next.js config (output: export)
├── tailwind.config.js     # Tailwind + custom colors
├── tsconfig.json          # TypeScript config
└── package.json           # Dependencies

```

## Deployment Options

### Option 1: Static Export (Current Setup)
The project is configured with `output: 'export'` which generates static HTML files.

**Deploy to:**
- Netlify (drag & drop the `out/` folder)
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

### Option 2: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 3: Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

## Customization

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  'peacock-teal': {
    500: '#YOUR_COLOR',
    // ... other shades
  }
}
```

### Change Fonts
1. Update Google Fonts import in `app/globals.css`
2. Update font family in `tailwind.config.js`

### Add New Pages
1. Create new folder in `app/` directory
2. Add `page.tsx` file
3. The route is automatically available

### Modify Content
- Business info: Update text in page files
- Images: Replace files in `public/images/`
- Contact info: Update in `components/Footer.tsx` and `app/contact/page.tsx`

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Build Errors
```bash
rm -rf .next node_modules
npm install
npm run build
```

### TypeScript Errors
```bash
npm run lint
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Static export for fast loading
- Image optimization via Next.js Image component
- Lazy loading for images
- CSS optimization via Tailwind
- Minimal JavaScript bundle

## Contact

For technical support or questions:
- **Phone**: +91-11-95741628 | +91-8775520830
- **Email**: contact@creativearchite@gmail.com
- **Location**: Green Park, Delhi NCR

---

Built with Next.js 14 | Designed with Peacock Teal | Powered by React & TypeScript
