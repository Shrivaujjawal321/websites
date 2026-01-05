# Pooja Khanna Design Workshop

A modern, sophisticated website for Pooja Khanna Design Workshop - an architectural firm specializing in Hospitality Design and Landscape Architecture based in Rajouri Garden, Delhi NCR.

## Design Features

### Color Scheme
- **Primary Color**: Viridian Green (#40826D) - A sophisticated blue-green representing sustainability and growth
- **Secondary Color**: Dark Viridian (#2A5A4C) - For contrast and depth
- **Accent Color**: Light Viridian (#7DBDA8) - For highlights and interactive elements

### Typography
- **Headings**: Marcellus (Serif) - Elegant and timeless
- **Body**: Mulish (Sans-serif) - Clean and highly readable

### Unique UI Components
1. **Background Boxes** - Interactive animated grid background on the hero section
2. **Animated Tooltip** - Team member showcase with elegant hover effects
3. **Animated Grid Pattern** - Dynamic dotted surface pattern for visual depth

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build**: Static Export (`output: 'export'`)

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Home page
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── ui/
│       ├── background-boxes.tsx       # Background Boxes component
│       ├── animated-tooltip.tsx       # Icon Cloud (Team) component
│       └── animated-grid-pattern.tsx  # Dotted Surface component
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   └── assets/
│       └── images/         # Project images
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Pages

1. **Home** - Hero section with Background Boxes, services overview, featured projects, stats, and CTA
2. **About** - Company story, values, team showcase with Animated Tooltip, credentials
3. **Services** - Detailed service offerings (Hospitality Design & Landscape Architecture), process, deliverables
4. **Portfolio** - Project showcase with filtering, categories, project details
5. **Contact** - Contact form, location map, contact information, working hours

## Business Information

- **Name**: Pooja Khanna Design Workshop
- **Location**: Rajouri Garden, Delhi NCR
- **Phone**: +91-11-85522618
- **Email**: info@poojakhannadesi.com
- **Services**:
  - Hospitality Design
  - Landscape Architecture
- **Experience**: 15 years
- **Projects**: 68+ completed
- **Team**: 7 professionals

## Installation & Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# The build output will be in the /out directory
```

## Features

- Fully responsive design
- Smooth animations and transitions
- SEO optimized
- Static site generation for fast loading
- Accessible navigation
- Modern UI/UX design
- Contact form
- Project filtering
- Professional branding

## Design Principles

This website follows bold, intentional design principles:

- **Typography**: Custom font pairing (Marcellus + Mulish) for brand identity
- **Color**: Sophisticated Viridian Green palette representing sustainability
- **Motion**: Purposeful animations using Framer Motion
- **Backgrounds**: Layered with animated patterns for depth
- **Accessibility**: WCAG AA compliant color contrasts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Pooja Khanna Design Workshop. All rights reserved.
