# Anita Chopra Interior Architects - Next.js Website

A modern, responsive website for Anita Chopra Interior Architects built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Modern Design**: Rose/Pink color scheme with Playfair Display and Epilogue fonts
- **Animated UI Components**:
  - Vortex particle effect on hero section
  - Animated grid patterns
  - Background paths animation
  - Smooth page transitions with Framer Motion
- **Fully Responsive**: Mobile-first design that works on all devices
- **Static Export**: Configured for static site generation
- **Performance Optimized**: Fast loading times and smooth animations
- **Accessibility**: WCAG AA compliant color contrasts

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Custom components with shadcn/ui patterns
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Copy your images to `public/images/`:
   - project-1.png
   - project-2.png
   - project-3.png
   - project-4.png
   - about-hero.png

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This will generate a static export in the `out/` directory.

## Project Structure

```
nextjs-website/
├── app/                      # Next.js app directory
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── portfolio/           # Portfolio page
│   ├── services/            # Services page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── components/              # React components
│   ├── ui/                  # UI components
│   │   ├── animated-grid-pattern.tsx
│   │   ├── background-paths.tsx
│   │   ├── button.tsx
│   │   └── vortex.tsx
│   ├── footer.tsx           # Footer component
│   └── navbar.tsx           # Navigation component
├── lib/                     # Utility functions
│   └── utils.ts
├── public/                  # Static assets
│   └── images/             # Project images
└── package.json            # Dependencies

```

## Color Palette

- **Primary**: Rose (#E84A70 - HSL 346 77% 55%)
- **Secondary**: Light Pink (#F4C4D8 - HSL 338 72% 85%)
- **Accent**: Pink (#EC4C8C - HSL 330 81% 60%)
- **Background**: White/Dark variations
- **Typography**: Playfair Display (display), Epilogue (body)

## Design Components Used

1. **Vortex**: Particle animation effect for hero section
2. **Animated Grid Pattern**: Animated background grid pattern
3. **Background Paths**: SVG path animations for visual interest

## Business Information

- **Company**: Anita Chopra Interior Architects
- **Location**: Rohini, Delhi NCR, India
- **Experience**: 18 years
- **Projects**: 88+ completed
- **Team**: 7 professionals
- **Services**: Commercial Spaces, Interior Architecture, Heritage Conservation, Residential Design

## Contact

- **Phone**: +91-11-30294953, +91-8752902683
- **Email**: contact@anitachoprainte@outlook.com
- **Address**: Rohini, Delhi NCR, India

## License

© 2025 Anita Chopra Interior Architects. All rights reserved.
