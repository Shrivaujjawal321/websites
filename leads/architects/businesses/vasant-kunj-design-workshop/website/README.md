# Vasant Kunj Design Workshop - Website

A modern, art-driven website for Vasant Kunj Design Workshop built with Next.js 14, featuring bold design elements and premium UI components.

## About

Vasant Kunj Design Workshop is an architectural firm with 18 years of experience specializing in:
- Healthcare Architecture
- Hospitality Design
- Industrial Chic Interiors
- 3D Visualization

**Design Philosophy**: Human-centric design focused on user experience

## Features

### Design Elements
- **Primary Color**: CELADON (#ACE1AF) with soft green palette
- **Typography**:
  - Headings: Bitter (serif)
  - Body: Open Sans (sans-serif)
- **UI Components**:
  - Background Boxes - Interactive animated grid background
  - Vortex - Particle-based animated background
  - Animated Tooltip - Interactive team member showcase

### Pages
1. **Home** - Hero with Vortex effect, stats with Background Boxes, services preview
2. **About** - Company story, values, team with Animated Tooltip
3. **Services** - Detailed service offerings with process overview
4. **Portfolio** - Project showcase with 6 featured works
5. **Contact** - Contact form and business information

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Special Effects**: Simplex Noise (for Vortex component)
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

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

Generate static export:
```bash
npm run build
```

The static files will be generated in the `out/` directory.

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
│   │   ├── animated-tooltip.tsx
│   │   ├── background-boxes.tsx
│   │   └── vortex.tsx
│   ├── footer.tsx
│   └── navbar.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── images/
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Business Information

- **Name**: Vasant Kunj Design Workshop
- **Location**: Vasant Kunj, Delhi NCR, India
- **Phone**: +91-11-90772759
- **Email**: info@vasantkunjdesig.com
- **Experience**: 18 Years
- **Team Size**: 11 Members
- **Projects Completed**: 36+
- **Signature Style**: Industrial Chic

## Design Guidelines

This website follows art-driven UI principles:
- Bold, intentional design choices
- Strong typography hierarchy
- Purposeful animations
- High contrast, accessible color combinations (WCAG AA compliant)
- Distinctive visual identity avoiding generic templates

## License

© 2025 Vasant Kunj Design Workshop. All rights reserved.

## Development Notes

- The site uses `output: 'export'` in next.config.js for static generation
- Images are unoptimized for static export compatibility
- All images use Unsplash placeholders and should be replaced with actual project photos
- Fonts are loaded from Google Fonts
- The design prioritizes user experience and accessibility
