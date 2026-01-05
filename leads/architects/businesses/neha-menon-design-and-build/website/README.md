# Neha Menon Design & Build - Modern Website

A modern, production-ready Next.js 14 website for Neha Menon Design & Build, an architecture firm based in Pitampura, Delhi NCR.

## Design Philosophy

This website follows bold, art-driven UI design principles with:
- **Typography**: Cormorant (headings) and Karla (body text) for distinctive character
- **Color Scheme**: Crimson/Scarlet (#dc143c, #ff2400) with dark backgrounds (#1a0a0d)
- **Components**: Advanced UI components including Vortex, Animated Grid Pattern, and Animated Tooltip
- **Motion**: Purposeful animations using Framer Motion for storytelling

## Features

- **Modern Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling with custom color scheme
- **Framer Motion** for smooth animations
- **Advanced UI Components**:
  - Vortex effect on hero section
  - Animated Grid Pattern on services page
  - Animated Tooltip for team members
- **Fully Responsive** design
- **Static Export** ready with `output: 'export'`

## Pages

1. **Home** (`/`) - Hero with Vortex effect, services overview, testimonials
2. **About** (`/about`) - Company story, team with animated tooltips, awards
3. **Services** (`/services`) - Detailed service offerings with animated grid background
4. **Portfolio** (`/portfolio`) - Project showcase grid
5. **Contact** (`/contact`) - Contact form and information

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

This will create a static export in the `out/` directory.

### Production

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
│       ├── vortex.tsx              # Vortex effect component
│       ├── animated-grid-pattern.tsx
│       └── animated-tooltip.tsx
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Technologies

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Simplex Noise** - Noise generation for Vortex
- **Lucide React** - Icon library

## Color Palette

- **Crimson**: #dc143c (Primary)
- **Scarlet**: #ff2400 (Accent)
- **Dark**: #1a0a0d (Background)

## Fonts

- **Headings**: Cormorant (serif)
- **Body**: Karla (sans-serif)

## Business Information

- **Name**: Neha Menon Design & Build
- **Location**: Pitampura, Delhi NCR
- **Experience**: 9+ years
- **Projects**: 38+ completed
- **Specializations**: Interior Architecture, Sustainable Architecture, Heritage Conservation
- **Contact**:
  - Phone: +91-8839988165
  - Email: info@nehamenondesign.com
  - Office: +91-11-39807833

## License

© 2025 Neha Menon Design & Build. All rights reserved.
