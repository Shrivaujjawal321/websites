# Vasant Kunj Planning Studio - Next.js Website

A modern, bold architectural website built with Next.js 14, featuring a sage green color palette and art-driven design.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for smooth animations
- **Custom UI Components**:
  - Background Paths - Animated flowing path patterns
  - Dotted Surface - Subtle dotted background texture
  - Animated Grid Pattern - Dynamic grid animations
- **Typography**:
  - Cormorant Garamond for headings
  - Karla for body text
- **Color Palette**:
  - Primary: Sage Green (#9DC183)
  - Secondary: Deep Sage (#7A9B76)
  - Natural earthy tones throughout
- **Static Export** ready with `output: 'export'`

## Business Information

- **Name**: Vasant Kunj Planning Studio
- **Location**: Lajpat Nagar, Delhi NCR
- **Phone**: +91-11-68809965
- **Email**: contact@vasantkunjplann@hotmail.com
- **Experience**: 25 years
- **Projects**: 111+ completed
- **Team**: 10 professionals

## Services

1. Hospitality Design
2. Residential Design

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

### Build

```bash
npm run build
```

This will create a static export in the `out` directory.

### Start Production Server

```bash
npm start
```

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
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
│       ├── button.tsx              # Button component
│       ├── background-paths.tsx    # Animated path backgrounds
│       ├── dotted-surface.tsx      # Dotted pattern overlay
│       └── animated-grid-pattern.tsx # Grid animation
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Design Philosophy

This website follows a bold, art-driven design approach with:

- **Strong Visual Identity**: Sage green theme creates a natural, calming atmosphere
- **Intentional Typography**: Cormorant Garamond brings elegance, Karla ensures readability
- **Purposeful Animation**: Subtle, meaningful animations enhance user experience
- **Clean Hierarchy**: Clear visual structure guides users through content
- **Accessible**: WCAG AA compliant color contrasts and semantic HTML

## Tech Stack

- Next.js 14.2.5
- React 18.3.1
- TypeScript 5
- Tailwind CSS 3.4.1
- Framer Motion 11.3.28
- Lucide React (icons)

## License

© 2025 Vasant Kunj Planning Studio. All rights reserved.
