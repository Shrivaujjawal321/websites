# Priya Kapoor Architect & Associates - Website

A modern, premium website built with Next.js 14, featuring cutting-edge UI components and animations.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom Coquelicot color scheme
- **Framer Motion** for smooth animations
- **Three.js** and React Three Fiber for 3D effects
- **Custom UI Components**:
  - Canvas Reveal Effect (Home page services)
  - Background Paths (About page hero)
  - Pulse Beams (Contact page hero)

## Color Scheme

The website uses the **Coquelicot** color scheme - a vivid orange-red palette:
- Primary: #FF3800
- Dark: #B32700
- Light: #FF7A54

## Typography

- **Headings**: Yeseva One (serif)
- **Body**: Josefin Sans (sans-serif)

## Pages

1. **Home** (`/`) - Hero section with Canvas Reveal Effect on service cards
2. **About** (`/about`) - Company story with Background Paths animation
3. **Services** (`/services`) - Detailed service offerings
4. **Portfolio** (`/portfolio`) - Project showcase
5. **Contact** (`/contact`) - Contact form with Pulse Beams effect

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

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

### Build for Production

```bash
npm run build
```

This will generate a static export in the `out` directory.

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
│   │   ├── background-paths.tsx
│   │   ├── button.tsx
│   │   ├── canvas-reveal-effect.tsx
│   │   └── pulse-beams.tsx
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

## Key Components

### Canvas Reveal Effect
Used on the home page for interactive service cards that reveal animated dot matrices on hover.

### Background Paths
Animated SVG paths creating a dynamic background effect on the About page hero section.

### Pulse Beams
Animated connection lines with gradient effects, creating a tech-forward aesthetic on the Contact page.

## Business Information

- **Company**: Priya Kapoor Architect & Associates
- **Location**: Saket, Delhi NCR
- **Experience**: 19 years
- **Projects**: 31+ completed (97,500 sq.ft)
- **Specializations**: Commercial Spaces, Residential Design
- **Contact**:
  - Phone: +91-11-46876179, +91-9888619700
  - Email: contact@priyakapoorarch@outlook.com

## Design Philosophy

The website embodies a modern, bold aesthetic with:
- Art-driven UI design
- Human-centric approach
- Bold use of the Coquelicot color scheme
- Purposeful animations that enhance storytelling
- Clean, accessible execution

## Technologies Used

- Next.js 14.2.5
- React 18.3.1
- TypeScript 5.5.4
- Tailwind CSS 3.4.7
- Framer Motion 11.3.19
- Three.js 0.166.1
- @react-three/fiber 8.16.8
- Lucide React (icons)

## License

© 2024 Priya Kapoor Architect & Associates. All rights reserved.
