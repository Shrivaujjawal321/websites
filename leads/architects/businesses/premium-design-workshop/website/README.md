# Premium Design Workshop - Next.js 14 Website

A modern, elegant architecture firm website built with Next.js 14, featuring stunning animations and a sophisticated Glaucous color scheme.

## Features

- **Next.js 14** with App Router and TypeScript
- **Tailwind CSS** for styling with custom Glaucous color theme
- **Framer Motion** for smooth, engaging animations
- **Custom UI Components**:
  - Background Paths - Animated SVG path backgrounds
  - Pulse Beams - Dynamic gradient beam animations
  - Animated Tooltip - Interactive team member showcase
- **Responsive Design** - Fully optimized for all devices
- **Static Export** - Pre-rendered for optimal performance
- **Custom Typography** - Literata (headings) + Lexend (body)

## Color Scheme

**Glaucous** - Elegant grayish-blue tones:
- Primary: #6082B6
- Dark: #3D5A8C
- Light: #94B3D4

## Pages

1. **Home** - Hero with Background Paths, services overview, featured projects, team showcase
2. **About** - Company story, philosophy, mission & vision, milestones, awards
3. **Services** - Detailed service offerings with Pulse Beams hero section
4. **Portfolio** - Filterable project showcase with 12 featured projects
5. **Contact** - Contact form, location map, FAQs, contact information

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

```bash
# Create production build
npm run build
```

The static site will be exported to the `out` directory.

## Project Structure

```
website/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI components
│   │   ├── animated-tooltip.tsx
│   │   ├── background-paths.tsx
│   │   ├── button.tsx
│   │   └── pulse-beams.tsx
│   ├── Footer.tsx        # Site footer
│   └── Navbar.tsx        # Navigation header
├── lib/                  # Utilities
│   └── utils.ts          # Helper functions
├── public/               # Static assets
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## Business Information

**Premium Design Workshop**
- **Location**: Vasant Vihar, Delhi NCR
- **Experience**: 20+ years
- **Projects**: 74+ completed projects
- **Area**: 80,022 sq.ft total
- **Team**: 14 professionals including 4 licensed architects
- **Awards**: 3 industry awards

### Specializations
- Sustainable Architecture
- Commercial Spaces
- Urban Planning
- Heritage Conservation

### Contact
- **Office**: +91-11-58614621
- **Mobile**: +91-9984602011
- **Email**: info@premiumdesignwo.com
- **Registration**: Council of Architecture - CA/33443/2008

### Professional Affiliations
- IIID Member (since 2020)
- IGBC Certified Professional (since 2022)
- IIA Associate Member (since 2017)

## Technologies Used

- **Framework**: Next.js 14.2.5
- **Language**: TypeScript 5.5.3
- **Styling**: Tailwind CSS 3.4.6
- **Animations**: Framer Motion 11.3.19
- **UI Components**: Radix UI (slots)
- **Icons**: Lucide React 0.416.0
- **Utilities**: clsx, tailwind-merge, class-variance-authority

## Design Philosophy

The website follows a bold, intentional design approach that:
- Tells the brand story through thoughtful visual choices
- Uses expressive typography (Literata + Lexend)
- Features a unique Glaucous color palette
- Includes purposeful, high-quality animations
- Maintains clean, accessible execution (WCAG AA compliant)
- Creates memorable user experiences

## License

Copyright © 2024 Premium Design Workshop. All rights reserved.
