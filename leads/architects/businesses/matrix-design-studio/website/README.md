# Matrix Design Studio - Modern Next.js Website

A modern, production-ready Next.js 14 website for Matrix Design Studio, featuring custom UI components and a distinctive mint/seafoam color scheme.

## Features

### Design Philosophy
- **Bold Typography**: Righteous for headings, Asap for body text
- **Distinctive Color Scheme**: Mint (#98ff98) and Seafoam (#3eb489) with dark accents (#0f1f1a)
- **Custom UI Components**:
  - Background Paths (animated SVG hero section)
  - Background Boxes (interactive grid animation)
  - Animated Tooltip (team member showcase)
- **Fully Responsive**: Mobile-first design approach
- **Dark Mode Ready**: Complete dark mode support

### Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Components**: Radix UI primitives
- **Icons**: Lucide React
- **Font Optimization**: Next.js Font optimization

### Pages
1. **Home** - BackgroundPaths hero, services overview, featured projects
2. **About** - Company story, team (AnimatedTooltip), awards, philosophy
3. **Services** - BackgroundBoxes hero, detailed service descriptions
4. **Portfolio** - Filterable project gallery, 12 sample projects
5. **Contact** - Contact form, map integration, FAQs

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Export static site
npm run build
```

The site will be available at `http://localhost:3000`

### Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── globals.css         # Global styles & CSS variables
│   ├── page.tsx            # Homepage
│   ├── about/page.tsx      # About page
│   ├── services/page.tsx   # Services page
│   ├── portfolio/page.tsx  # Portfolio page
│   └── contact/page.tsx    # Contact page
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/
│       ├── background-paths.tsx    # Animated SVG paths hero
│       ├── background-boxes.tsx    # Interactive grid animation
│       ├── animated-tooltip.tsx    # Team member tooltips
│       └── button.tsx              # Button component
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── next.config.js          # Next.js config (export mode)
├── tailwind.config.ts      # Tailwind config with custom colors
├── tsconfig.json           # TypeScript config
└── package.json            # Dependencies
```

## Business Information

**Matrix Design Studio**
- **Location**: Mayur Vihar, Delhi NCR
- **Experience**: 22 years
- **Projects Completed**: 47+
- **Team Size**: 4 professionals
- **Specializations**:
  - Hospitality Design
  - Sustainable Architecture
  - Residential Design

**Contact**
- Phone: +91-11-99298892 / +91-9811676862
- Email: info@matrixdesignstu.com
- Council of Architecture: CA/54573/1999
- IGBC Member since 2018

## Design System

### Colors

**Primary Palette:**
- Mint: `#98ff98` (primary actions, headings)
- Seafoam: `#3eb489` (accents, CTAs)
- Dark: `#0f1f1a` (text, backgrounds)

**Usage:**
- Headers: Gradient from seafoam to mint
- CTAs: Seafoam background
- Backgrounds: Layered gradients with mint/seafoam tints

### Typography

**Font Families:**
- Headings: `Righteous` (display font)
- Body: `Asap` (sans-serif)

**Font Classes:**
- `.font-righteous` - For headings
- `.font-asap` - For body text

### Components

**Background Paths**
```tsx
import { BackgroundPaths } from "@/components/ui/background-paths";

<BackgroundPaths
  title="Your Title"
  subtitle="Your subtitle"
  ctaText="Get Started"
  ctaLink="/contact"
/>
```

**Background Boxes**
```tsx
import { Boxes } from "@/components/ui/background-boxes";

<div className="relative overflow-hidden">
  <Boxes />
  <div className="relative z-30">Your content</div>
</div>
```

**Animated Tooltip**
```tsx
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const team = [
  { id: 1, name: "Name", designation: "Role", image: "url" }
];

<AnimatedTooltip items={team} />
```

## Static Export

This project is configured for static export (`output: 'export'`). The built site will be in the `out/` directory and can be deployed to any static hosting service.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2024 Matrix Design Studio. All rights reserved.

## Development Notes

- All images use Unsplash placeholder URLs
- Contact form is client-side only (no backend integration)
- Map uses Google Maps embed
- Fonts are optimized via Next.js font optimization
- All animations respect `prefers-reduced-motion`
