# Canvas Architects - Next.js 14 Website

A modern, professional website for Canvas Architects built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Modern Stack**: Built with Next.js 14, React 18, TypeScript, and Tailwind CSS
- **Static Export**: Configured for static site generation with `output: 'export'`
- **Animated Components**:
  - Canvas Reveal Effect using Three.js and React Three Fiber
  - Animated Grid Pattern with Framer Motion
- **Forest Green Theme**: Custom color palette with shades of forest green
- **Typography**: Merriweather (serif) and Nunito (sans-serif) fonts
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Page Animations**: Smooth scroll and entrance animations using Framer Motion

## Color Scheme

The website uses a forest green color palette:
- Primary: Forest Green (#3d8b64 - forest-500)
- Dark: #1a3a2d (forest-950)
- Light: #f0f7f4 (forest-50)

## Typography

- **Headings**: Merriweather (serif font)
- **Body Text**: Nunito (sans-serif font)

## Pages

1. **Home** (`/`) - Hero section with animated grid, featured projects, services preview
2. **About** (`/about`) - Company story, credentials, approach
3. **Services** (`/services`) - Detailed service offerings
4. **Portfolio** (`/portfolio`) - Project showcase with image gallery
5. **Contact** (`/contact`) - Contact form and information

## Components

### UI Components
- `canvas-reveal-effect.tsx` - Interactive canvas animation using Three.js
- `animated-grid.tsx` - Animated background grid pattern

### Layout Components
- `Navbar.tsx` - Responsive navigation with mobile menu
- `Footer.tsx` - Footer with links and contact information

## Installation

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

## Project Structure

```
canvas-architects/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── about/page.tsx      # About page
│   ├── services/page.tsx   # Services page
│   ├── portfolio/page.tsx  # Portfolio page
│   └── contact/page.tsx    # Contact page
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── ui/
│       ├── canvas-reveal-effect.tsx
│       └── animated-grid.tsx
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   └── images/             # Static images
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Business Information

- **Company**: Canvas Architects
- **Location**: Dwarka, Delhi NCR
- **Experience**: 11 years
- **Projects**: 63+ completed
- **Team**: 6 professional members
- **Specializations**:
  - Sustainable Architecture
  - Landscape Architecture
  - Healthcare Architecture
  - Residential Design

## Contact

- **Phone**: +91-11-71321478
- **Email**: info@canvasarchitect.com
- **Address**: Dwarka, Delhi NCR

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js
- React Three Fiber
- Lucide React (icons)

## License

© 2025 Canvas Architects. All rights reserved.
