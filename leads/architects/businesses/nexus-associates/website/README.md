# Nexus Associates - Modern Architectural Website

A sophisticated, modern website for Nexus Associates, featuring cutting-edge design components and a unique Dusty Blue/Slate Blue color scheme. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

### Design Elements
- **Unique Color Scheme**: Dusty Blue/Slate Blue (#6A7BA2 primary, #3D4F7C dark, #A9B8D4 light)
- **Premium Typography**: Cormorant Garamond for headings, Nunito for body text
- **Advanced UI Components**:
  - Background Boxes with interactive hover effects
  - Pulse Beams with animated gradients
  - Animated Grid Pattern for depth and visual interest

### Pages
1. **Home** - Hero section with Background Boxes, stats, about preview, featured projects, and services
2. **About** - Company story, credentials, values, and team information
3. **Services** - Detailed service descriptions with visual hierarchy
4. **Portfolio** - Filterable project gallery with smooth animations
5. **Contact** - Contact form with Pulse Beams effect and business information

### Technical Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build**: Static site generation (`output: 'export'`)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

This will create a static export in the `out` directory, ready for deployment.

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
│   └── page.tsx (home)
├── components/
│   ├── ui/
│   │   ├── animated-grid.tsx
│   │   ├── background-boxes.tsx
│   │   └── pulse-beams.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Business Information

**Nexus Associates**
- **Location**: Vasant Kunj, Delhi NCR
- **Experience**: 16 years
- **Specializations**:
  - Hospitality Design
  - Heritage Conservation
  - Landscape Architecture
- **Completed Projects**: 74+
- **Team Size**: 14 professionals

**Contact**:
- Phone: +91-11-44974997
- Email: info@nexusassociates.com

## Customization

### Colors
Edit `tailwind.config.ts` to modify the color scheme:
```typescript
colors: {
  primary: {
    DEFAULT: "#6A7BA2",
    dark: "#3D4F7C",
    light: "#A9B8D4",
  },
  dustyBlue: {
    // ... color variants
  }
}
```

### Typography
Fonts are configured in `app/layout.tsx` using Google Fonts:
- Cormorant Garamond (headings)
- Nunito (body text)

## Deployment

The website is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply run `npm run build` and deploy the `out` directory.

## License

Copyright © 2025 Nexus Associates. All rights reserved.
