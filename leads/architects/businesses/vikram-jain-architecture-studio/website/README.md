# Vikram Jain Architecture Studio

A modern, art-driven Next.js 14 website for Vikram Jain Architecture Studio, featuring bold golden design with innovative UI components.

## Design Features

### Color Palette
- **Primary Color**: MIKADO YELLOW (#FFC40C)
- **Theme**: Vibrant golden palette with gradient accents
- **Typography**:
  - Headings: Playfair Display (serif)
  - Body: Cabin (sans-serif)

### UI Components
- **Background Boxes**: Animated golden grid effect on homepage
- **Canvas Reveal Effect**: Interactive hover cards on about page
- **Animated Tooltip**: Team member showcase on services page
- **Framer Motion**: Smooth animations throughout

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Components**: shadcn/ui compatible structure

## Business Information

- **Name**: Vikram Jain Architecture Studio
- **Location**: Mayur Vihar, Delhi NCR, India
- **Experience**: 23 years
- **Team**: 12 professionals
- **Projects**: 38+ completed
- **Services**:
  - Residential Design
  - Healthcare Architecture
  - Interior Architecture

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
```

This will create a static export in the `out` directory.

### Export Static Site

The project is configured with `output: 'export'` in `next.config.js`, so running `npm run build` will generate a static site that can be deployed anywhere.

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Homepage
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/
│       ├── background-boxes.tsx
│       ├── canvas-reveal-effect.tsx
│       ├── animated-tooltip.tsx
│       └── button.tsx
├── lib/
│   └── utils.ts            # Utility functions
└── public/
    └── assets/
        └── images/         # Project images
```

## Contact Information

- **Phone**: +91-11-45106710, +91-9949523806
- **Email**: info@vikramjainarchi.com
- **Address**: Mayur Vihar, Delhi NCR, India

## License

Copyright © 2025 Vikram Jain Architecture Studio. All rights reserved.
