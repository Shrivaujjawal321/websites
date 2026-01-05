# Anita Singh Construction Consultants - Next.js Website

A modern, beautiful Next.js 14 website for Anita Singh Construction Consultants, featuring cutting-edge design and animation.

## Features

- **Modern Design**: Orange and Indigo color scheme with expressive Syne and Manrope typography
- **Animated Components**:
  - Background Paths with animated SVG patterns
  - Animated Grid Pattern with pulsing effects
  - Pulse Beams for dynamic visual interest
- **Fully Responsive**: Mobile-first design that works on all devices
- **Static Export**: Optimized for deployment as static files
- **Accessibility**: Built with semantic HTML and WCAG standards

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

## Business Information

- **Name**: Anita Singh Construction Consultants
- **Location**: Shahdara, Delhi NCR, India
- **Experience**: 9 Years
- **Team**: 8 Members
- **Projects**: 72+ Completed
- **Phone**: +91-11-52667417, +91-9861264081
- **Email**: contact@anitasinghconst@hotmail.com

## Services

1. Sustainable Architecture
2. Hospitality Design
3. Healthcare Architecture
4. Educational Spaces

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
npm run export
```

### Development

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

The site is configured for static export. After running `npm run build`, the static files will be in the `out/` directory.

## Project Structure

```
nextjs-site/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI components
│   │   ├── button.tsx
│   │   ├── background-paths.tsx
│   │   ├── animated-grid-pattern.tsx
│   │   └── pulse-beams.tsx
│   ├── navbar.tsx        # Navigation component
│   └── footer.tsx        # Footer component
├── lib/                  # Utility functions
│   └── utils.ts
├── public/               # Static assets
│   └── images/          # Project images
└── package.json
```

## Design Choices

### Color Palette
- **Primary**: Orange (#ff6b35) - Warm, energetic, professional
- **Secondary**: Indigo (#6366f1) - Sophisticated, trustworthy
- **Accent**: Gradient combinations for visual interest

### Typography
- **Display**: Syne - Bold, expressive for headings
- **Body**: Manrope - Humanist, readable for content

### Unique Components
1. **Background Paths**: Animated SVG path patterns that flow across the hero
2. **Animated Grid Pattern**: Pulsing grid squares that create depth
3. **Pulse Beams**: Dynamic connection lines for services page

### Animation Strategy
- Purposeful motion that enhances storytelling
- Framer Motion for smooth, performant animations
- Staggered reveals for sequential content
- Hover states that provide feedback

## Deployment

This site is configured for static export and can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

Simply run `npm run build` and deploy the `out/` directory.

## License

© 2025 Anita Singh Construction Consultants. All rights reserved.
