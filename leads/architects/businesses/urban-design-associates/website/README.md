# Urban Design Associates - Modern Architecture Website

A stunning Next.js 14 website for Urban Design Associates, featuring a unique teal green color scheme and advanced UI components.

## Features

- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Unique Design**: Custom teal green color scheme (#006D5B) with Playfair Display and Source Sans Pro fonts
- **Advanced UI Components**:
  - Canvas Reveal Effect - Interactive dot matrix animations
  - Pulse Beams - Animated SVG gradient effects
  - Animated Tooltip - Smooth hover interactions
- **Fully Responsive**: Mobile-first design that works on all devices
- **Static Export**: Configured for static site generation
- **Smooth Animations**: Framer Motion for fluid page transitions
- **SEO Optimized**: Proper meta tags and semantic HTML

## Color Scheme

- Primary: #006D5B (Teal Green)
- Primary Dark: #004D40
- Primary Light: #26A69A
- Accent shades from teal-50 to teal-900

## Typography

- Headings: Playfair Display (serif)
- Body: Source Sans Pro (sans-serif)

## Pages

1. **Home** - Hero with Pulse Beams, Canvas Reveal services, team showcase
2. **About** - Company story, philosophy, mission, vision, milestones
3. **Services** - Detailed service offerings with process breakdown
4. **Portfolio** - Filterable project gallery
5. **Contact** - Contact form, business info, FAQs

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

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
│   │   ├── animated-tooltip.tsx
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

## Key Technologies

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Advanced animations
- **Three.js** - 3D graphics for Canvas Reveal
- **@react-three/fiber** - React renderer for Three.js
- **Lucide React** - Beautiful icons

## Business Information

- **Name**: Urban Design Associates
- **Location**: Defence Colony, Delhi NCR, India
- **Experience**: 9 years
- **Projects**: 141+ completed
- **Area**: 495,530 sq.ft designed
- **Team**: 11 professionals
- **Registration**: CA/99966/2001
- **Certifications**: IGBC, IIID
- **Awards**: GRIHA Exemplary Performance Award (2023)

## Contact

- **Phone**: +91-9823917428
- **Email**: info@urbandesignasso.com
- **Website**: Urban Design Associates

## License

Copyright © 2025 Urban Design Associates. All rights reserved.
