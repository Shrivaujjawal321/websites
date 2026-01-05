# Saket Design Consultancy - Modern Architecture Website

A sophisticated Next.js 14 website for Saket Design Consultancy, an architecture firm with 19 years of experience in South Extension, Delhi NCR.

## Design System

### Color Palette: Raisin Black Theme
- **Primary (Raisin Black)**: `#242124` - Main background and primary elements
- **Dark (Raisin Dark)**: `#121012` - Dark sections and accents
- **Light (Raisin Light)**: `#4A464A` - Borders and subtle highlights
- **Cream**: `#F5F1E8` - Main text color
- **Gold**: `#C9A961` - Accent color for CTAs and highlights
- **Gold Light**: `#E6D5A8` - Hover states and secondary accents

### Typography
- **Headings**: Lora (serif) - Elegant, sophisticated serif for visual hierarchy
- **Body**: Barlow (sans-serif) - Clean, readable sans-serif for content

## Features

### UI Components Implemented
1. **Background Boxes** - Animated grid pattern on homepage hero
2. **Pulse Beams** - Animated connection beams on contact page
3. **Animated Grid Pattern** - Interactive hover effects throughout

### Pages
- **Home** (`/`) - Hero with Background Boxes, services overview, featured projects
- **About** (`/about`) - Company story, philosophy, milestones, awards, credentials
- **Services** (`/services`) - Detailed service offerings with process breakdown
- **Portfolio** (`/portfolio`) - Filterable project gallery with 12 projects
- **Contact** (`/contact`) - Contact form with Pulse Beams effect, FAQ section

### Key Features
- Fully responsive design
- Smooth animations with Framer Motion
- Static site generation with `output: 'export'`
- SEO optimized metadata
- Accessible UI components
- Professional contact forms
- Interactive project filtering

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build**: Static export ready

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm start
```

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
│   │   ├── background-boxes.tsx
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

## Business Information

- **Firm Name**: Saket Design Consultancy
- **Location**: South Extension, Delhi NCR
- **Experience**: 19 years
- **Projects Completed**: 80+
- **Total Area**: 102,820 sq.ft
- **Registration**: Council of Architecture CA/46537/2014
- **Memberships**: IIA, IIID, IGBC

### Specializations
1. Commercial Spaces
2. Sustainable Architecture
3. Urban Planning
4. Heritage Conservation

### Contact Details
- **Office**: +91-11-63727239
- **Mobile**: +91-8884470985
- **Email**: contact@saketdesigncons@yahoo.com
- **Projects**: projects@saketdesignconsultancy.com

## Design Philosophy

Human-centric design focused on user experience with a Modern Contemporary approach that emphasizes:
- Contextually Responsive Design
- Functional Excellence
- Aesthetic Refinement
- Sustainable Consciousness
- Technological Currency

## Awards & Recognition
- IIA Award for Excellence in Architecture (2021)
- NDTV Design and Architecture Award (2023)
- HUDCO Design Award (2019)

## Development Notes

### Custom Components
The website implements sophisticated UI components following the design system guidelines:
- Custom color palette adapted to Raisin Black theme
- Framer Motion animations for smooth interactions
- Responsive design patterns
- Accessibility-first approach

### Performance
- Static site generation for optimal performance
- Optimized images with Next.js Image component
- Lazy loading for animations
- Minimal runtime JavaScript

## License

© 2024 Saket Design Consultancy. All rights reserved.
