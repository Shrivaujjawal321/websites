# Nexus Design Studio - Modern Architecture Website

A modern, responsive website built with Next.js 14, TypeScript, and Tailwind CSS featuring a warm Burnt Umber color scheme and stunning UI components.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom Burnt Umber theme
- **Framer Motion** for smooth animations
- **Custom UI Components**:
  - Background Paths - Animated SVG path backgrounds
  - Animated Tooltip - Interactive team member tooltips
  - Animated Grid Pattern - Dotted surface animations
- **Responsive Design** - Mobile-first approach
- **Custom Typography** - Cinzel for headings, Lato for body text
- **Static Export** - Ready for deployment

## Color Scheme

- **Primary (Burnt Umber)**: #8B4513
- **Dark**: #5C2E0A
- **Light Accents**: #D2A679

## Pages

1. **Home** - Hero section with stats, services, portfolio preview, and CTA
2. **About** - Company story, values, credentials, and expertise
3. **Services** - Detailed service offerings with images and features
4. **Portfolio** - Filterable project gallery with categories
5. **Contact** - Contact form and information

## Business Information

- **Name**: Nexus Design Studio
- **Location**: Gurugram DLF Phase 1, Delhi NCR, India
- **Phone**: +91-11-92771443, +91-8881634809
- **Email**: contact@nexusdesignstud@gmail.com
- **Experience**: 20 years
- **Team**: 5 professionals
- **Projects**: 96+ completed

## Services

- Urban Planning
- Educational Spaces
- Hospitality Design
- Heritage Conservation

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

```bash
npm run build
```

### Export Static Site

The site is configured to export as a static site:

```bash
npm run build
```

The static files will be in the `out` directory.

## Project Structure

```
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
│   │   ├── background-paths.tsx
│   │   └── button.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── favicon.ico
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Technologies Used

- Next.js 14.2.5
- React 18.3.1
- TypeScript 5.5.4
- Tailwind CSS 3.4.7
- Framer Motion 11.3.19
- Lucide React (Icons)
- Radix UI
- Class Variance Authority

## Design Principles

Following modern UI/UX best practices:

- Human-centric design focused on user experience
- Bold typography with Cinzel and Lato fonts
- High contrast accessible color combinations (WCAG AA compliant)
- Purposeful animations that enhance storytelling
- Layered backgrounds with subtle textures
- Clean, elegant execution

## Customization

### Colors

Edit the color scheme in `app/globals.css`:

```css
:root {
  --primary: 25 65% 31%; /* Burnt Umber */
  --secondary: 33 48% 64%; /* Light Burnt Umber */
  /* ... */
}
```

### Typography

Fonts are configured in `app/layout.tsx` using Google Fonts.

## Deployment

The site can be deployed to any static hosting service:

- Vercel (recommended)
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting provider

## License

© 2025 Nexus Design Studio. All rights reserved.
