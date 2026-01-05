# Arjun Bhatia Planning Studio - Next.js Website

A modern, elegant website for Arjun Bhatia Planning Studio built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Modern, responsive design with violet/purple color scheme
- Animated UI components with Framer Motion
- Static site generation with Next.js 14
- TypeScript for type safety
- Tailwind CSS for styling
- Custom Google Fonts (Outfit & Playfair Display)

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

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This will create a static export in the `out` folder that can be deployed to any static hosting service.

## Project Structure

```
nextjs-app/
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
│   ├── navigation.tsx    # Navigation component
│   └── footer.tsx        # Footer component
├── lib/                   # Utility functions
├── public/               # Static assets
│   └── images/          # Image files
└── ...config files
```

## Design System

### Colors

- Primary: Violet (#8B5CF6)
- Background: White
- Text: Dark Gray
- Accent: Purple variations

### Typography

- Headings: Playfair Display (Serif)
- Body: Outfit (Sans-serif)

### Components Used

1. **Background Paths** - Animated SVG paths in hero section
2. **Animated Grid Pattern** - Subtle animated grid background
3. **Animated Tooltip** - Interactive team member tooltips

## Pages

- **Home** (`/`) - Hero, services, portfolio preview, stats, team, CTA
- **About** (`/about`) - Company story, values, credentials
- **Services** (`/services`) - Detailed service offerings
- **Portfolio** (`/portfolio`) - Project gallery
- **Contact** (`/contact`) - Contact information and form

## License

© 2025 Arjun Bhatia Planning Studio. All rights reserved.
