# Defence Colony Planning Studio - Next.js Website

A modern, production-ready website for Defence Colony Planning Studio, an architecture firm in Punjabi Bagh specializing in Interior Architecture, Landscape Architecture, and Heritage Conservation.

## Design Philosophy

This website follows an intentional, art-driven design approach that emphasizes:

- **Bold Visual Identity**: Cobalt Blue (#0047ab) primary color scheme with Royal Blue (#4169e1) accents
- **Thoughtful Typography**: DM Sans for headings, IBM Plex Sans for body text
- **Purposeful Motion**: Framer Motion animations that enhance storytelling without distraction
- **Distinctive Components**: Custom UI components including Vortex hero, Animated Grid Pattern, and Animated Tooltips

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build**: Static Site Generation (SSG) with `output: 'export'`

## Features

### Custom UI Components

1. **Vortex** - Animated particle effect for hero sections
2. **Animated Grid Pattern** - Dynamic grid background for portfolio
3. **Animated Tooltip** - Interactive team member previews

### Pages

- **Home** (`/`) - Hero with Vortex effect, services overview, stats, team showcase
- **About** (`/about`) - Company story, philosophy, mission, vision, milestones, credentials
- **Services** (`/services`) - Detailed service offerings with processes and deliverables
- **Portfolio** (`/portfolio`) - Project showcase with Animated Grid Pattern background
- **Contact** (`/contact`) - Contact form, office information, FAQs, and map

### Design Features

- Fully responsive design (mobile-first approach)
- Accessibility-compliant (WCAG AA standards)
- Smooth page transitions and micro-interactions
- Optimized performance with static generation
- SEO-friendly meta tags and structure

## Color Scheme

```css
Primary (Cobalt Blue): #0047ab
Royal Blue: #4169e1
Light Blue: #f0f4ff
```

Extended palette available in `tailwind.config.ts` with shades from 50-900.

## Typography

- **Headings**: DM Sans (Google Fonts)
- **Body**: IBM Plex Sans (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18.x or higher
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

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

Generate a static build:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This will create an optimized static site in the `out` directory.

### Preview Production Build

After building, you can preview the production build locally:

```bash
npm run start
# or
yarn start
# or
pnpm start
```

## Project Structure

```
defence-colony-planning-studio/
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
│   │   ├── animated-grid-pattern.tsx
│   │   ├── animated-tooltip.tsx
│   │   └── vortex.tsx
│   ├── footer.tsx
│   └── navbar.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── (static assets)
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Business Information

**Defence Colony Planning Studio**

- **Location**: Punjabi Bagh, Delhi NCR, India
- **Phone**: +91-11-78386344 / +91-8811913675
- **Email**: info@defencecolonypl.com
- **Established**: 2009
- **Experience**: 15+ years
- **Projects Completed**: 67+
- **Team Size**: 13 professionals (6 licensed architects)
- **Total Area Designed**: 262,135 sq.ft

### Services

1. Interior Architecture
2. Landscape Architecture
3. Heritage Conservation

### Credentials

- **Council of Architecture**: CA/32006/2007
- **IIA**: Associate Member since 2020
- **IGBC**: Certified Professional Member since 2016

## Customization

### Updating Colors

Edit `tailwind.config.ts` to modify the color scheme:

```typescript
colors: {
  primary: {
    DEFAULT: "#0047ab",
    // ... other shades
  }
}
```

### Updating Typography

Edit `tailwind.config.ts` and update the font families:

```typescript
fontFamily: {
  heading: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
  body: ['var(--font-ibm-plex)', 'system-ui', 'sans-serif'],
}
```

### Adding Content

- Update page content in respective `page.tsx` files under `app/` directory
- Modify component props and data in component files
- Add new pages by creating new directories under `app/`

## Performance Optimization

- Static Site Generation (SSG) for optimal loading speed
- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Minimal bundle size with tree-shaking
- CSS optimization with Tailwind purge

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

This site is configured for static export and can be deployed to:

- Vercel (recommended for Next.js)
- Netlify
- GitHub Pages
- Any static hosting service

The build output is in the `out` directory after running `npm run build`.

## License

© 2024 Defence Colony Planning Studio. All rights reserved.

## Contact

For questions or support regarding this website:

- **Email**: info@defencecolonypl.com
- **Phone**: +91-8811913675
- **Address**: Punjabi Bagh, Delhi NCR, India

---

Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.
