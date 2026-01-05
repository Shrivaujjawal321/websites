# Gaurav Kapoor Building Designers - Modern Next.js Website

A production-ready, modern website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion featuring stunning UI components and animations.

## Design Philosophy

This website follows an art-driven UI design approach with:
- **Bold Typography**: Bebas Neue for headings, Barlow for body text
- **Charcoal/Smoke Color Scheme**: #36454f primary, #708090 smoke, #f5f5f5 light
- **Distinctive Visual Identity**: Custom UI components that tell a brand story
- **Purposeful Motion**: Framer Motion animations that enhance storytelling

## Features

### Pages
- **Home**: Vortex animated hero section with company overview
- **About**: Company story, milestones, awards, and credentials
- **Services**: Background Boxes component showcasing architectural services
- **Portfolio**: Project showcase with filtering and detailed views
- **Contact**: Pulse Beams animated contact page with form and FAQ

### UI Components
1. **Vortex** - Dynamic particle animation for hero sections
2. **Background Boxes** - Interactive grid animation for services
3. **Pulse Beams** - Animated connection beams for contact page

### Technical Stack
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- Simplex Noise for particle effects
- Lucide React for icons

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
```

This creates a static export in the `out` directory (configured with `output: 'export'`).

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and navigation
│   ├── page.tsx            # Home page with Vortex
│   ├── about/page.tsx      # About page
│   ├── services/page.tsx   # Services with Background Boxes
│   ├── portfolio/page.tsx  # Portfolio showcase
│   ├── contact/page.tsx    # Contact with Pulse Beams
│   └── globals.css         # Global styles
├── components/
│   ├── ui/
│   │   ├── vortex.tsx           # Vortex animation component
│   │   ├── background-boxes.tsx # Background boxes component
│   │   └── pulse-beams.tsx      # Pulse beams component
│   ├── navbar.tsx          # Navigation component
│   └── footer.tsx          # Footer component
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
└── tsconfig.json          # TypeScript configuration
```

## Color Palette

```css
Charcoal Primary: #36454f
Smoke Gray: #708090
Light Background: #f5f5f5
```

## Typography

- **Display Font**: Bebas Neue (headings)
- **Body Font**: Barlow (body text, UI elements)

## Business Information

**Gaurav Kapoor Building Designers**
- Location: Saket, Delhi NCR
- Experience: 16+ years
- Projects: 118+ completed
- Total Area: 87,845 sq.ft
- Team: 14 professionals
- Awards: 3 industry awards

### Services
- Residential Design
- Healthcare Architecture
- Sustainable Architecture

### Contact
- Office: +91-11-33383173
- Mobile: +91-9961910173
- Email: contact@gauravkapoorbui@gmail.com

### Professional Affiliations
- IIID Member
- IIA Associate
- IGBC Certified
- COA Reg: CA/36599/2000

## License

All rights reserved © 2024 Gaurav Kapoor Building Designers
