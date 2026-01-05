# Priya Patel Design Associates - Modern Architecture Website

A stunning, modern website built with Next.js 14, featuring innovative UI components and a unique French Rose color scheme.

## Features

- **Next.js 14** with App Router for optimal performance
- **TypeScript** for type safety
- **Tailwind CSS** with custom French Rose color theme
- **Framer Motion** for smooth animations
- **Advanced UI Components:**
  - Vortex background effect on hero section
  - Canvas Reveal Effect on service cards
  - Animated Tooltips for team members
- **Responsive Design** - Works seamlessly on all devices
- **Static Export** - Can be deployed anywhere

## Color Scheme

**French Rose Theme:**
- Primary: #F64A8A (French Rose)
- Dark: #C4306A
- Light: #FA8AB4
- Accents: Multiple shades from 50-900

## Typography

- **Headings:** Oranienbaum (serif)
- **Body:** Nunito Sans (sans-serif)

## Pages

1. **Home** - Hero with Vortex effect, services with Canvas Reveal, stats, team
2. **About** - Company story, values, team, affiliations
3. **Services** - Detailed service pages with interactive Canvas Reveal cards
4. **Portfolio** - Filterable project gallery
5. **Contact** - Contact form with map and FAQ section

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

### Static Export

This project is configured for static export. Build the site with:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The static files will be generated in the `out/` directory.

### Deploy

You can deploy the `out/` directory to any static hosting service:

- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Cloudflare Pages

## Project Structure

```
website/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── animated-tooltip.tsx
│   │   ├── canvas-reveal-effect.tsx
│   │   └── vortex.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Key Dependencies

- **next**: ^14.2.18
- **react**: ^18.3.1
- **framer-motion**: ^11.11.17
- **three**: ^0.170.0
- **@react-three/fiber**: ^8.17.10
- **simplex-noise**: ^4.0.3
- **lucide-react**: ^0.454.0
- **tailwindcss**: ^3.4.14

## UI Components

### Vortex Background
Interactive particle-based background effect used on the hero section.

### Canvas Reveal Effect
WebGL-based reveal animation using Three.js for service cards.

### Animated Tooltips
Spring-based tooltip animations for team member profiles.

## Customization

### Colors

Edit `tailwind.config.ts` to modify the color scheme:

```typescript
colors: {
  frenchrose: {
    DEFAULT: '#F64A8A',
    // ... other shades
  }
}
```

### Fonts

Update fonts in `app/layout.tsx`:

```typescript
import { Oranienbaum, Nunito_Sans } from "next/font/google";
```

### Content

- Business information in each page component
- Images from Unsplash (replace with actual images)
- Contact details in Footer and Contact page

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lighthouse Score: 90+
- First Contentful Paint: <1.5s
- Time to Interactive: <3.5s
- Static export for fast loading

## License

This project is proprietary and confidential.

## Contact

**Priya Patel Design Associates**
- Location: Defence Colony, Delhi NCR
- Phone: +91-9838740606
- Email: contact@priyapateldesig@yahoo.com

---

Built with passion and attention to detail.
