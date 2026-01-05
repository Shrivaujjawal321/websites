# Saket Construction Consultants - Modern Website

A stunning, modern website built with Next.js 14 for Saket Construction Consultants, featuring advanced UI components and the unique Moonstone color scheme.

## Features

### Design & Aesthetics
- **Color Scheme**: Moonstone (cool grayish-blue palette)
  - Primary: #3AA8C1
  - Dark: #267A8D
  - Light: #6DC4D6
- **Typography**:
  - Headings: Bitter (serif)
  - Body: Hind (sans-serif)
- **Modern UI Components**:
  - Canvas Reveal Effect (interactive 3D hover cards)
  - Vortex Effect (animated particle hero section)
  - Pulse Beams (animated connection lines)

### Technical Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Icons**: Lucide React

### Pages
1. **Home** - Vortex hero with animated particles, Canvas Reveal service cards
2. **About** - Company story, philosophy, milestones, awards
3. **Services** - Detailed service offerings with process breakdown
4. **Portfolio** - Project showcase with filtering
5. **Contact** - Form with Pulse Beams effect, FAQ section

## Getting Started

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

The static export will be generated in the `out` directory.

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
│   │   ├── canvas-reveal-effect.tsx
│   │   ├── pulse-beams.tsx
│   │   └── vortex.tsx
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
Interactive cards that reveal a 3D dot matrix animation on hover. Used in the services section on the homepage.

### Vortex
Full-screen animated particle effect creating a dynamic, flowing vortex. Used as the hero section background.

### Pulse Beams
Animated connection lines that pulse with gradient colors. Used in the contact page hero section.

## Design Philosophy

This website embodies the principle of "bold, intentional, and deeply human digital interfaces" with:
- Strong typography hierarchy using Bitter and Hind fonts
- Moonstone color scheme creating a sophisticated, professional feel
- Purposeful animations that enhance rather than distract
- High contrast, WCAG AA accessible color combinations
- Distinctive visual identity avoiding generic design patterns

## Business Information

- **Firm**: Saket Construction Consultants
- **Location**: Malviya Nagar, Delhi NCR
- **Experience**: 11 years
- **Style**: Minimalist
- **Specializations**: Sustainable Architecture, Landscape Architecture, Heritage Conservation
- **Philosophy**: Timeless architecture rooted in contextual sensitivity

## Contact

- **Phone**: +91-11-82097553, +91-8893042958
- **Email**: contact@saketconstructi@outlook.com
- **Address**: Malviya Nagar, Delhi NCR, India

## License

All rights reserved - Saket Construction Consultants © 2024
