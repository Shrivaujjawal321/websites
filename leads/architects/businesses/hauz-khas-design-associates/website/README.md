# Hauz Khas Design Associates - Modern Next.js Website

A production-ready, modern website built with Next.js 14, TypeScript, and Tailwind CSS for Hauz Khas Design Associates, an architectural firm based in Model Town, Delhi NCR.

## Design Philosophy

This website follows a bold, intentional design approach featuring:

- **Color Scheme**: Slate/Gunmetal (#708090 primary, #2a3439 gunmetal, #f5f7f9 light)
- **Typography**: "Zilla Slab" for headings, "Source Sans Pro" for body text
- **Design Style**: Modern Contemporary with sophisticated aesthetics

## Features

### Pages
- **Home**: Hero section with animated background boxes, services overview, stats, testimonials
- **About**: Company story, design philosophy, mission/vision, milestones, awards
- **Services**: Detailed service descriptions with interactive icon cloud visualization
- **Portfolio**: Project showcase with animated grid pattern and filtering
- **Contact**: Contact form, business information, FAQ section

### UI Components
1. **Background Boxes**: Animated grid of interactive boxes for hero sections (Framer Motion)
2. **Interactive Icon Cloud**: 3D rotating icon cloud displaying tools and technologies (react-icon-cloud)
3. **Animated Grid Pattern**: Dynamic grid pattern with animated squares for backgrounds (Framer Motion)

### Technical Features
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- Static export ready (`output: 'export'`)
- Responsive design for all screen sizes
- SEO optimized with metadata
- Dark mode support with next-themes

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
│   │   └── interactive-icon-cloud.tsx
│   ├── footer.tsx
│   └── navbar.tsx
├── lib/
│   └── utils.ts
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm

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

This will generate a static export in the `out/` directory, ready for deployment to any static hosting service.

## Dependencies

### Core
- next: ^14.2.5
- react: ^18.3.1
- react-dom: ^18.3.1

### UI & Animation
- framer-motion: ^11.3.28
- next-themes: ^0.3.0
- react-icon-cloud: ^4.1.4
- lucide-react: ^0.424.0

### Utilities
- clsx: ^2.1.1
- tailwind-merge: ^2.4.0

### Development
- typescript: ^5.5.4
- tailwindcss: ^3.4.7
- autoprefixer: ^10.4.20
- postcss: ^8.4.41

## Business Information

**Hauz Khas Design Associates**
- Location: Model Town, Delhi NCR
- Experience: 20+ years
- Projects: 41+ completed (404,199 sq.ft)
- Team: 8 professionals including 4 licensed architects
- Specializations: Residential Design, Urban Planning, Sustainable Architecture, Educational Spaces
- Registration: Council of Architecture CA/7798/2004
- Member: IGBC (since 2020)

## Contact

- Office: +91-11-93866693
- Mobile: +91-7036532501
- Email: contact@hauzkhasdesigna@gmail.com
- Projects: projects@hauzkhasdesignassociates.com

## License

Copyright © 2024 Hauz Khas Design Associates. All rights reserved.
