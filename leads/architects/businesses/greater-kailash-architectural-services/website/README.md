# Greater Kailash Architectural Services - Modern Next.js Website

A stunning, modern website built with Next.js 14, featuring advanced UI components and a bold design aesthetic.

## Design Philosophy

This website follows a distinctive design philosophy focused on:
- **Bold, intentional design** - Every element serves the brand narrative
- **Steel Blue & Metallic color scheme** - Professional yet distinctive (#4682b4 primary, #b0c4de metallic, #1a2633 dark)
- **Premium typography** - Poppins for headings, Manrope for body text
- **Advanced animations** - Vortex hero, Canvas Reveal effects, Interactive Icon Cloud

## Features

### Pages
- **Home** - Hero with Vortex effect, services with Canvas Reveal, expertise with Icon Cloud
- **About** - Company story, philosophy, milestones, credentials
- **Services** - Detailed service offerings with process breakdown
- **Portfolio** - Project showcase with filtering by category
- **Contact** - Contact form, information, FAQs, map

### UI Components
1. **Vortex** - Animated particle background for hero section
2. **Canvas Reveal Effect** - Interactive service cards with shader effects
3. **Icon Cloud** - Circular animated icon display for expertise

### Technical Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Icons**: Lucide React

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
website/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── vortex.tsx
│   │   ├── canvas-reveal-effect.tsx
│   │   └── icon-cloud.tsx
│   ├── navbar.tsx
│   └── footer.tsx
├── lib/
│   └── utils.ts
├── package.json
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Color Scheme

- **Primary**: #4682b4 (Steel Blue)
- **Metallic**: #b0c4de (Light Steel Blue)
- **Dark**: #1a2633 (Deep Navy)

## Typography

- **Headings**: Poppins (Google Fonts)
- **Body**: Manrope (Google Fonts)

## Business Information

- **Name**: Greater Kailash Architectural Services
- **Location**: Defence Colony, Delhi NCR
- **Experience**: 8+ years
- **Projects**: 77+ completed
- **Total Area**: 98,852 sq.ft
- **Specialization**: Commercial Spaces, Landscape Architecture
- **Registration**: Council of Architecture CA/79772/2015
- **Membership**: IIID Member since 2021

## Contact

- **Phone**: +91-9839713722, +91-11-52171766
- **Email**: contact@greaterkailasha@rediffmail.com
- **Address**: Defence Colony, Delhi NCR, India

## Production Deployment

This website is configured with `output: 'export'` for static site generation. To deploy:

```bash
npm run build
```

The static files will be generated in the `out/` directory and can be deployed to any static hosting service.

## License

© 2024 Greater Kailash Architectural Services. All rights reserved.
