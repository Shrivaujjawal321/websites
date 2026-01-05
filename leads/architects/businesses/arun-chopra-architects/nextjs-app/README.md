# Arun Chopra Architects - Next.js Website

A modern, responsive website for Arun Chopra Architects built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Modern Design**: Elegant slate & gold color scheme with Cormorant Garamond typography
- **Animated Components**: Vortex effects, animated grid patterns, and background paths
- **Fully Responsive**: Optimized for all devices from mobile to desktop
- **Static Export**: Configured for static HTML export with `output: 'export'`
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Performance**: Optimized images and animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Cormorant Garamond (serif) & DM Sans (sans-serif)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# The static files will be in the `out` directory
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Project Structure

```
nextjs-app/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI components
│   ├── Navigation.tsx    # Navigation component
│   └── Footer.tsx        # Footer component
├── lib/                   # Utility functions
├── public/               # Static assets
│   └── images/          # Image files
└── package.json          # Dependencies
```

## Pages

- **Home**: Hero with vortex effect, services, featured projects, stats
- **About**: Company story, values, team information
- **Services**: Detailed service offerings and process
- **Portfolio**: Project showcase with filtering
- **Contact**: Contact form and information

## Color Palette

- **Primary**: Gold/Yellow (#CA8A04)
- **Background**: Slate 950 (#0F172A)
- **Text**: Slate 50 (#F8FAFC)
- **Accents**: Slate 800-900 shades

## Design Components Used

1. **Background Paths**: Animated SVG paths creating elegant motion
2. **Vortex**: Particle effect for hero sections
3. **Animated Grid Pattern**: Subtle grid animations for sections

## Deployment

The site is configured for static export. After building:

```bash
npm run build
```

Deploy the `out` directory to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## License

© 2025 Arun Chopra Architects. All rights reserved.
