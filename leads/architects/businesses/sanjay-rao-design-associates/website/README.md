# Sanjay Rao Design Associates - Modern Website

A modern, responsive Next.js 14 website for Sanjay Rao Design Associates, featuring contemporary design and advanced UI components.

## Features

- **Modern Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Static Export**: Configured for static site generation with `output: 'export'`
- **Custom Typography**: Aleo for headings, Signika for body text
- **Sunset Orange Theme**: Warm peachy orange color scheme (#FAD6A5 primary, #D4A86A dark, #FCE5C5 light, #8B5A2B accent)
- **Advanced UI Components**:
  - Canvas Reveal Effect with Three.js
  - Animated Tooltip with Framer Motion
  - Animated Grid Background Pattern
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Powered by Framer Motion
- **SEO Optimized**: Proper meta tags and semantic HTML

## Pages

- **Home**: Hero section with animated grid, services showcase with canvas reveal, stats, and team members
- **About**: Company story, values, credentials, and mission
- **Services**: Detailed service offerings with canvas reveal effects
- **Portfolio**: Filterable project gallery with 8+ projects
- **Contact**: Contact form and information

## Getting Started

### Prerequisites

- Node.js 18.x or higher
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

### Building for Production

Build the static site:

```bash
npm run build
```

The static files will be generated in the `out` directory.

### Starting Production Server

```bash
npm start
```

## Project Structure

```
website/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI components
│   │   ├── canvas-reveal-effect.tsx
│   │   ├── animated-tooltip.tsx
│   │   └── animated-grid-background.tsx
│   ├── Navbar.tsx        # Navigation component
│   └── Footer.tsx        # Footer component
├── lib/                  # Utilities
│   └── utils.ts          # Helper functions
├── public/               # Static assets
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Project dependencies
```

## Technologies Used

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Aleo, Signika)

## Color Palette

- **Primary**: #FAD6A5 (Sunset Orange)
- **Primary Dark**: #D4A86A
- **Primary Light**: #FCE5C5
- **Accent**: #8B5A2B
- **Background**: #FFFFFF
- **Text**: #1A1A1A

## Business Information

- **Company**: Sanjay Rao Design Associates
- **Location**: Karol Bagh, Delhi NCR
- **Phone**: +91-11-88514539
- **Email**: info@sanjayraodesign.com
- **Experience**: 15 Years
- **Team**: 6 Professionals
- **Projects**: 29+ Completed

## Services

- Landscape Architecture
- Interior Architecture
- Educational Spaces

## Deployment

This site can be deployed to any static hosting service:

- Vercel (recommended for Next.js)
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Azure Static Web Apps

For Vercel deployment:

```bash
npm install -g vercel
vercel
```

## License

© 2025 Sanjay Rao Design Associates. All rights reserved.

## Support

For support, email info@sanjayraodesign.com or call +91-11-88514539.
