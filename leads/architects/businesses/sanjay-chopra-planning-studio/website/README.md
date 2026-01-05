# Sanjay Chopra Planning Studio - Website

A modern, responsive website for Sanjay Chopra Planning Studio, a 20-year-old architecture firm in Gurugram DLF Phase 1 specializing in Healthcare Architecture, Residential Design, and Hospitality Design.

## Features

- **Modern Design**: Built with Next.js 14 and TypeScript for optimal performance
- **Caribbean Green Theme**: Fresh, vibrant color scheme (#00CC99 primary, #008866 dark, #4DE6C2 light)
- **Custom Typography**: Josefin Slab for headings, Sarabun for body text
- **Advanced UI Components**:
  - Background Paths - Animated flowing paths in hero sections
  - Icon Cloud (AnimatedTooltip) - Interactive team member displays
  - Dotted Surface (AnimatedGridPattern) - Dynamic grid patterns
- **Smooth Animations**: Framer Motion for fluid transitions and interactions
- **Fully Responsive**: Mobile-first design that works on all devices
- **Static Export**: Optimized for deployment to any static hosting

## Pages

1. **Home** - Hero section, services overview, statistics, testimonials
2. **About** - Company story, philosophy, mission/vision, milestones, credentials
3. **Services** - Detailed service offerings (Healthcare, Residential, Hospitality)
4. **Portfolio** - Project showcase with filtering capabilities
5. **Contact** - Contact form, business information, FAQs

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **UI Components**: Custom components based on shadcn/ui
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Josefin Slab, Sarabun)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This will create an optimized static export in the `out` directory.

## Project Structure

```
website/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # UI components
│   │   ├── animated-grid-pattern.tsx
│   │   ├── animated-tooltip.tsx
│   │   ├── background-paths.tsx
│   │   └── button.tsx
│   ├── Footer.tsx        # Footer component
│   └── Navbar.tsx        # Navigation component
├── lib/                  # Utility functions
│   └── utils.ts          # Helper utilities
├── public/               # Static assets
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Color Scheme

The website uses a Caribbean Green color palette:

- **Primary**: #00CC99 (Caribbean Green)
- **Dark**: #008866 (Caribbean Dark)
- **Light**: #4DE6C2 (Caribbean Light)
- **Accent**: #00FFB3 (Caribbean Accent)

## Typography

- **Headings**: Josefin Slab (300, 400, 600, 700)
- **Body**: Sarabun (300, 400, 500, 600, 700)

## Key Features Implemented

### UI Components

1. **Background Paths**: Animated SVG paths that flow across hero sections
2. **Animated Grid Pattern**: Dynamic dotted surface with animated squares
3. **Animated Tooltip**: Interactive tooltips for team member displays

### Animations

- Smooth page transitions
- Scroll-triggered animations
- Hover effects on cards and buttons
- Staggered element reveals

### Responsive Design

- Mobile-first approach
- Breakpoints: 768px (tablet), 1024px (desktop), 1440px (large desktop)
- Touch-friendly navigation

## Business Information

- **Name**: Sanjay Chopra Planning Studio
- **Location**: Gurugram DLF Phase 1, Delhi NCR
- **Experience**: 20+ years
- **Projects**: 92+ completed (355,882 sq.ft)
- **Team**: 5 professionals (3 licensed architects)
- **Specializations**: Healthcare Architecture, Residential Design, Hospitality Design
- **Credentials**: Council of Architecture (CA/63378/2017), IIID Member, IIA Associate
- **Awards**: Trends Excellence Award (2021), World Architecture Festival Award Nominee (2024)

## Contact Information

- **Phone**: +91-11-39404299, +91-8766310181
- **Email**: contact@sanjaychoprapla@rediffmail.com
- **Hours**: Mon-Fri 10:00 AM - 6:00 PM, Sat 10:00 AM - 2:00 PM

## Deployment

The website is configured for static export (`output: 'export'` in next.config.js) and can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply run `npm run build` and upload the `out` directory.

## License

© 2024 Sanjay Chopra Planning Studio. All rights reserved.
