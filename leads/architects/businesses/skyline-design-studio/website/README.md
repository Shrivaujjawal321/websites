# Skyline Design Studio - Next.js Website

A modern, responsive website for Skyline Design Studio, an architectural firm specializing in Landscape Architecture and Heritage Conservation.

## Overview

**Company**: Skyline Design Studio
**Location**: Nehru Place, Delhi NCR
**Experience**: 22 years
**Specializations**: Landscape Architecture, Heritage Conservation
**Team Size**: 4 professional members
**Projects Completed**: 110+

## Design System

### Color Palette (Burnt Sienna Theme)
- **Primary**: #E97451 (Burnt Sienna)
- **Primary Dark**: #B85638
- **Primary Light**: #F4A384
- **Secondary**: #1A1A1A (Dark background)
- **Secondary Light**: #2D2D2D
- **Accent**: #FFF5E6 (Cream/Off-white)
- **Accent Dark**: #F5E6D3

### Typography
- **Headings**: Gilda Display (serif)
- **Body**: Questrial (sans-serif)

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom Burnt Sienna theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **3D Components**: React Icon Cloud
- **Theme**: next-themes for theme management
- **Build**: Static Export (`output: 'export'`)

## UI Components

### Implemented Components
1. **Background Boxes** - Interactive grid animation on hero section with Burnt Sienna hover effects
2. **Pulse Beams** - Animated SVG beams with custom Burnt Sienna gradients
3. **Icon Cloud** - 3D rotating cloud of architecture software icons (AutoCAD, SketchUp, Revit, etc.)
4. **Animated Tooltip** - Team member avatars with interactive hover tooltips

### Pages
- **Home** (`/`) - Hero with Background Boxes, team with Animated Tooltips, featured projects, services preview
- **About** (`/about`) - Company story with Pulse Beams, values, Icon Cloud for tools & technologies, credentials
- **Services** (`/services`) - Landscape Architecture, Heritage Conservation details, process workflow
- **Portfolio** (`/portfolio`) - Filterable project gallery (All, Residential, Commercial, Landscape, Heritage)
- **Contact** (`/contact`) - Contact form, location info, FAQ section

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
skyline-design-studio/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Home page
│   ├── about/page.tsx      # About page
│   ├── services/page.tsx   # Services page
│   ├── portfolio/page.tsx  # Portfolio page
│   └── contact/page.tsx    # Contact page
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── ui/
│       ├── background-boxes.tsx
│       ├── pulse-beams.tsx
│       ├── icon-cloud.tsx
│       └── animated-tooltip.tsx
├── lib/
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## Key Features

- **Fully Responsive** - Mobile-first design
- **Static Export** - Can be deployed to any static hosting
- **Performance Optimized** - Optimized images and animations
- **SEO Ready** - Proper meta tags and semantic HTML
- **Accessible** - WCAG compliant color contrast
- **Modern Animations** - Smooth Framer Motion animations
- **Interactive UI** - Engaging hover effects and transitions

## Development

The website uses Next.js 14's App Router with the following configuration:

- TypeScript for type safety
- Tailwind CSS for styling with custom color scheme
- Framer Motion for animations
- Static export for easy deployment
- Custom fonts (Gilda Display + Questrial)

## Contact Information

- **Address**: Nehru Place, Delhi NCR
- **Phone**: +91-11-52189987
- **Email**: info@skylinedesignst.com

## License

All rights reserved © 2025 Skyline Design Studio
