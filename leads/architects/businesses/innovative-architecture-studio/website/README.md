# Innovative Architecture Studio - Modern Next.js Website

A modern, production-ready website built with Next.js 14, TypeScript, Tailwind CSS, and advanced UI components for Innovative Architecture Studio, a premier architectural firm in Janakpuri with 15+ years of excellence.

## Features

### Design & UI
- **Custom Color Scheme**: Sand/Taupe palette (#c2b280, #483c32, #faf8f5)
- **Typography**: Eczar for headings, Quattrocento Sans for body text
- **Advanced UI Components**:
  - **Vortex Effect**: Animated particle system for hero section
  - **Background Boxes**: Interactive grid pattern for services
  - **Icon Cloud**: 3D rotating icon display for portfolio
- **Responsive Design**: Mobile-first approach with smooth animations
- **Dark Mode Support**: Built-in theme switching capability

### Pages
1. **Home**: Hero with Vortex, Why Choose Us, Services Overview, Testimonial, CTA
2. **About**: Company story, design philosophy, mission/vision, milestones, awards
3. **Services**: Detailed service offerings with Background Boxes effect
4. **Portfolio**: Project showcase with Icon Cloud and filtering
5. **Contact**: Contact form, business information, FAQs

### Technical Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Custom components with shadcn/ui patterns

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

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

### Building for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The static site will be exported to the `out` directory, ready for deployment.

## Project Structure

```
website/
├── app/                      # Next.js 14 App Router
│   ├── layout.tsx           # Root layout with fonts & theme
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles
│   ├── about/               # About page
│   ├── services/            # Services page
│   ├── portfolio/           # Portfolio page
│   └── contact/             # Contact page
├── components/
│   ├── ui/                  # UI components
│   │   ├── vortex.tsx      # Vortex particle effect
│   │   ├── background-boxes.tsx  # Animated grid
│   │   └── animated-grid-pattern.tsx  # Icon cloud
│   ├── navbar.tsx           # Navigation bar
│   ├── footer.tsx           # Footer component
│   └── theme-provider.tsx   # Theme context
├── lib/
│   └── utils.ts             # Utility functions (cn)
├── public/                  # Static assets
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
```

## Customization

### Colors
Edit `tailwind.config.ts` to modify the color scheme:
```typescript
colors: {
  sand: {
    DEFAULT: '#c2b280',
    light: '#faf8f5',
    dark: '#a89968',
  },
  taupe: {
    DEFAULT: '#483c32',
    light: '#6b5d52',
    dark: '#2d241d',
  },
}
```

### Typography
Fonts are loaded in `app/layout.tsx` using next/font/google:
- Eczar (headings)
- Quattrocento Sans (body)

### Content
All content is embedded in the page components. To modify:
1. Navigate to the relevant page in `app/`
2. Update text, links, or data structures
3. Changes will reflect immediately in development mode

## Business Information

**Firm**: Innovative Architecture Studio
**Location**: Janakpuri, Delhi NCR
**Experience**: 15 years
**Projects**: 129+ completed (191,952 sq.ft)
**Specializations**: Educational Spaces, Interior Architecture
**Philosophy**: Timeless architecture rooted in contextual sensitivity

**Contact**:
- Phone: +91-11-89728459, +91-7027482638
- Email: contact@innovativearchi@gmail.com
- COA Registration: CA/32100/1998
- IGBC Member

## Component Usage

### Vortex (Hero Section)
```tsx
<Vortex
  backgroundColor="#faf8f5"
  rangeY={800}
  particleCount={500}
  baseHue={35}
>
  {/* Your content */}
</Vortex>
```

### Background Boxes (Services)
```tsx
<section className="relative overflow-hidden">
  <div className="absolute inset-0 [mask-image:radial-gradient(transparent,white)]" />
  <Boxes />
  {/* Your content */}
</section>
```

### Icon Cloud (Portfolio)
```tsx
<IconCloud iconSlugs={[
  "autocad", "sketchup", "revit", // etc.
]} />
```

## Deployment

This site is configured for static export (`output: 'export'` in next.config.js).

### Deploy to Vercel
```bash
vercel
```

### Deploy to Netlify
```bash
netlify deploy --prod --dir=out
```

### Deploy to any static host
1. Build: `npm run build`
2. Upload the `out` directory to your hosting provider

## Performance

- **Optimized Images**: Next.js Image component (configured for static export)
- **Code Splitting**: Automatic via Next.js App Router
- **Font Optimization**: next/font/google for optimal loading
- **CSS**: Tailwind CSS with PurgeCSS for minimal bundle size

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Innovative Architecture Studio. All rights reserved.

## Support

For technical support or questions about the website, contact the development team.
