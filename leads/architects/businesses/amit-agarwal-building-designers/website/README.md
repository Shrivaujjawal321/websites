# Amit Agarwal Building Designers - Next.js Website

A modern, high-performance website built with Next.js 14, showcasing architectural excellence and sustainable design.

## Design Features

### UI Components Used
1. **Background Boxes** - Interactive isometric grid on homepage hero
2. **Animated Grid Pattern** - Pulsing grid cells on services page
3. **Vortex** - Particle flow canvas on portfolio page

### Design System
- **Typography**: Playfair Display (serif headings) + Outfit (body text)
- **Color Palette**:
  - Primary: Deep Charcoal (#0a0a0a)
  - Accent: Emerald Green (#10b981)
  - Text: White with neutral variations
- **Theme**: Dark, sophisticated architecture aesthetic

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Custom components with advanced animations

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Homepage with Background Boxes
│   ├── about/page.tsx      # About page
│   ├── services/page.tsx   # Services with Animated Grid
│   ├── portfolio/page.tsx  # Portfolio with Vortex
│   └── contact/page.tsx    # Contact form
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/                 # UI components
│       ├── background-boxes.tsx
│       ├── animated-grid-pattern.tsx
│       └── vortex.tsx
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   └── images/             # Project images
└── [config files]
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

### Export Static Site

```bash
npm run build
```

The static files will be in the `out/` directory.

## Business Information

- **Name**: Amit Agarwal Building Designers
- **Location**: Nehru Place, Delhi NCR, India
- **Experience**: 15+ years
- **Projects**: 36+ completed
- **Team**: 11 professionals
- **Services**: Hospitality Design, Sustainable Architecture

## Contact

- **Phone**: +91-11-34122089, +91-8858485368
- **Email**: info@amitagarwalbuil.com
- **Hours**: Mon-Fri 10AM-6PM, Sat 10AM-2PM

## License

© 2025 Amit Agarwal Building Designers. All rights reserved.
