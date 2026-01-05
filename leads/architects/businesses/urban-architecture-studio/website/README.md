# Urban Architecture Studio - Next.js Website

A modern, sophisticated website for Urban Architecture Studio built with Next.js 14, featuring a unique Eigengrau color scheme and advanced UI components.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for smooth animations
- **Static Export** ready (`output: 'export'`)

## Design System

### Color Scheme: Eigengrau
A sophisticated very dark gray palette creating a premium, modern aesthetic:

- **Primary**: `#16161D` - Main background
- **Dark**: `#0A0A0F` - Deeper backgrounds
- **Light**: `#2E2E3A` - Subtle accents
- **Accent**: `#4A4A5E` - Interactive elements
- **Muted**: `#6B6B82` - Secondary text

### Typography

- **Headings**: Montagu Slab - Elegant serif font for titles
- **Body**: Inter - Clean, readable sans-serif

### UI Components

Three custom UI components integrated:

1. **Background Boxes** - Interactive grid pattern with hover effects
2. **Vortex** - Dynamic particle animation for hero sections
3. **Animated Grid Pattern** - Subtle dotted surface animation

## Pages

1. **Home** (`/`) - Hero with Vortex, services, stats, featured projects
2. **About** (`/about`) - Company story, credentials, values, location
3. **Services** (`/services`) - Detailed service offerings and process
4. **Portfolio** (`/portfolio`) - Project showcase with categories
5. **Contact** (`/contact`) - Contact form and information

## Business Information

- **Name**: Urban Architecture Studio
- **Location**: Greater Kailash, Delhi NCR
- **Phone**: +91-11-86819597
- **Email**: contact@urbanarchitectu@yahoo.com
- **Experience**: 10 years
- **Team**: 11 members
- **Projects**: 132+ completed

### Services
- Landscape Architecture
- Urban Planning

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

```bash
npm run build
```

This creates a static export in the `out` directory.

### Production

```bash
npm start
```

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
│   │   ├── animated-grid-pattern.tsx
│   │   ├── background-boxes.tsx
│   │   └── vortex.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── (static assets)
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Technologies

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Simplex Noise** - Noise generation for Vortex
- **Lucide React** - Icon library

## Design Philosophy

This website follows strict UI design principles:

- **Bold Typography**: Montagu Slab headings create distinctive character
- **Sophisticated Colors**: Eigengrau palette avoids cliché gradients
- **Purposeful Motion**: Framer Motion animations enhance storytelling
- **Layered Depth**: Background components add atmosphere
- **Accessible Design**: WCAG AA compliant color contrasts

## Customization

### Colors

Edit `tailwind.config.ts` to modify the Eigengrau color palette:

```typescript
colors: {
  eigengrau: {
    primary: '#16161D',
    dark: '#0A0A0F',
    light: '#2E2E3A',
    accent: '#4A4A5E',
    muted: '#6B6B82',
  },
}
```

### Typography

Change fonts in `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Montagu+Slab:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');
```

## License

© 2025 Urban Architecture Studio. All rights reserved.
