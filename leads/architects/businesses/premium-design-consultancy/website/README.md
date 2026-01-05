# Premium Design Consultancy - Next.js Website

A modern, responsive website for Premium Design Consultancy built with Next.js 14, TypeScript, and Tailwind CSS featuring stunning UI components and animations.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom Amaranth color scheme
- **Framer Motion** for smooth animations
- **Custom UI Components**:
  - Canvas Reveal Effect (with Three.js)
  - Animated Tooltip
  - Animated Grid Pattern
- **Responsive Design** - Mobile-first approach
- **Static Export** ready for deployment
- **Google Fonts**: Fraunces (headings) and Outfit (body)

## Design Theme

- **Primary Color**: Amaranth (#E52B50) - Vibrant magenta-rose
- **Dark Accent**: #A31D3A
- **Light Accent**: #F47A94
- **Typography**:
  - Headings: Fraunces (serif)
  - Body: Outfit (sans-serif)

## Pages

1. **Home** - Hero with animated grid, services showcase with canvas reveal, stats, and CTA
2. **About** - Company story, mission, vision, values, and location
3. **Services** - Detailed service offerings with images and process
4. **Portfolio** - Filterable project gallery with 9 projects
5. **Contact** - Contact form and information

## Installation

1. Navigate to the project directory:
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\premium-design-consultancy\website"
```

2. Install dependencies:
```bash
npm install
```

## Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

Create a production build:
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
│   │   ├── animated-grid.tsx
│   │   ├── animated-tooltip.tsx
│   │   └── canvas-reveal-effect.tsx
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

## Business Information

- **Company**: Premium Design Consultancy
- **Location**: Vasant Vihar, Delhi NCR
- **Phone**: +91-11-54595694
- **Email**: contact@premiumdesignco@gmail.com
- **Experience**: 19 years
- **Projects**: 114+ completed
- **Team**: 3 professionals

## Services

1. Educational Spaces
2. Commercial Spaces
3. Healthcare Architecture
4. Heritage Conservation

## Technologies Used

- Next.js 14.2.3
- React 18.3.1
- TypeScript 5.4.5
- Tailwind CSS 3.4.3
- Framer Motion 11.2.10
- Three.js 0.164.1
- @react-three/fiber 8.16.6
- Lucide React (icons)

## License

Copyright © 2025 Premium Design Consultancy. All rights reserved.
