# Nehru Place Architects - Modern Website

A modern, production-ready Next.js 14 website for Nehru Place Architects featuring stunning animations and a deep sea color scheme.

## Design Specifications

- **Color Scheme**: Ocean/Deep Sea theme
  - Primary: #006994
  - Deep: #1b4d6e
  - Light: #f0f8ff
- **Typography**:
  - Headings: Philosopher
  - Body: Source Sans Pro
- **UI Components**: Vortex (hero), Background Paths (about), Pulse Beams (contact)

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- React 18

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
```

This generates a static export in the `out` directory ready for deployment.

## Project Structure

```
website/
├── app/                 # Next.js app router pages
├── components/          # React components
│   ├── ui/             # UI components (Vortex, BackgroundPaths, PulseBeams)
│   ├── Navbar.tsx      # Navigation component
│   └── Footer.tsx      # Footer component
├── lib/                # Utilities
└── public/             # Static assets
```

## Features

- Static site generation (SSG)
- Responsive design
- Accessible components (WCAG AA compliant)
- Optimized animations with Framer Motion
- Custom ocean-themed color palette
- Professional typography system
