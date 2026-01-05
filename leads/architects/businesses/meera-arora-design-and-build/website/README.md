# Meera Arora Design & Build - Website

A modern, production-ready Next.js 14 website for Meera Arora Design & Build, a premium architecture firm in Defence Colony specializing in sustainable green architecture.

## Design Features

### Color Scheme: Wisteria / Soft Purple
- Primary: `#c9a0dc`
- Deep: `#9b59b6`
- Dark: `#1a0f1e`
- Light: `#e8d5f0`
- Accent: `#d4a5e8`

### Typography
- **Headings**: Marcellus (serif)
- **Body**: Hind Siliguri (sans-serif)

### Premium UI Components
- **Vortex**: Animated particle system for hero section
- **Pulse Beams**: Animated SVG beams for about page
- **Animated Grid Pattern**: Dynamic grid pattern for portfolio

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Homepage with Vortex hero
│   ├── about/
│   │   └── page.tsx        # About page with Pulse Beams
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio with Animated Grid
│   └── contact/
│       └── page.tsx        # Contact page with form
├── components/
│   ├── ui/
│   │   ├── vortex.tsx              # Vortex animation
│   │   ├── pulse-beams.tsx         # Pulse Beams animation
│   │   └── animated-grid-pattern.tsx # Grid pattern
│   └── layout/
│       ├── navbar.tsx      # Navigation component
│       └── footer.tsx      # Footer component
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/
│   ├── images/             # Project images
│   └── icons/              # Icons and logos
├── next.config.js          # Next.js config (output: export)
├── tailwind.config.ts      # Tailwind config with custom colors
├── tsconfig.json           # TypeScript config
└── package.json            # Dependencies
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. **Run development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

1. **Build the static export**

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This creates a static export in the `out/` directory.

2. **Test the production build locally**

```bash
npx serve@latest out
```

## Pages Overview

### Homepage (`/`)
- Vortex animated hero section
- Stats showcase
- Services overview
- Why choose us section
- Call-to-action

### About (`/about`)
- Pulse Beams hero animation
- Company story
- Design philosophy
- Mission & vision
- Milestones timeline
- Credentials & awards

### Services (`/services`)
- Comprehensive service descriptions
- Process breakdown
- Approach methodology
- Project statistics

### Portfolio (`/portfolio`)
- Animated Grid Pattern hero
- Project showcase grid
- Featured project highlight
- Project statistics

### Contact (`/contact`)
- Contact form with validation
- Office information
- Social media links
- FAQ section

## Business Information

- **Name**: Meera Arora Design & Build
- **Location**: Defence Colony, Delhi NCR
- **Experience**: 25+ years
- **Specializations**: Educational Spaces, Interior Architecture, Residential Design, Hospitality Design
- **Projects Completed**: 41+
- **Total Area Designed**: 112,529 sq.ft
- **Team Size**: 5 professionals (4 licensed architects)
- **Affiliations**: IIA, IGBC, IIID

## Customization

### Colors
Edit `tailwind.config.ts` to modify the color scheme:

```typescript
colors: {
  wisteria: {
    primary: "#c9a0dc",
    deep: "#9b59b6",
    dark: "#1a0f1e",
    light: "#e8d5f0",
    accent: "#d4a5e8",
  },
},
```

### Fonts
Fonts are configured in `app/layout.tsx`. To change:

```typescript
import { YourFont } from "next/font/google";

const yourFont = YourFont({
  // configuration
});
```

### Content
All content is embedded in the page components. Edit the respective files in `app/` directory to update text, images, or structure.

## Deployment

### Static Export
The site is configured for static export (`output: 'export'` in `next.config.js`).

Deploy the `out/` directory to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

### Environment Variables
No environment variables required for basic deployment.

## Dependencies

### Core
- `next`: ^14.2.5
- `react`: ^18.3.1
- `react-dom`: ^18.3.1

### UI & Animation
- `framer-motion`: ^11.3.28
- `simplex-noise`: ^4.0.1
- `lucide-react`: ^0.428.0

### Utilities
- `clsx`: ^2.1.1
- `tailwind-merge`: ^2.5.2

### Development
- `typescript`: ^5.5.4
- `tailwindcss`: ^3.4.10
- `eslint`: ^8.57.0

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Static export for fast loading
- Optimized animations with Framer Motion
- Lazy loading for components
- Responsive images
- Minimal bundle size

## Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Alt text for images (when added)

## License

All rights reserved - Meera Arora Design & Build © 2025

## Support

For questions or issues:
- Email: contact@meeraaroradesig@yahoo.com
- Phone: +91-8860007523

---

**Built with Next.js 14, TypeScript, and Tailwind CSS**
