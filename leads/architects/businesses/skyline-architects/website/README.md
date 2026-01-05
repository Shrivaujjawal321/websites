# Skyline Architects - Next.js Website

A modern, elegant website for Skyline Architects built with Next.js 14, featuring a sophisticated Charcoal color scheme and advanced UI components.

## Features

- **Modern Tech Stack**: Next.js 14 with App Router, TypeScript, and Tailwind CSS
- **Unique Design**: Charcoal color palette (#36454F) with Special Elite and Karla typography
- **Advanced UI Components**:
  - Background Boxes: Interactive grid animation
  - Background Paths: Flowing SVG path animations
  - Animated Tooltip: Team member showcase with smooth interactions
- **Responsive Design**: Fully responsive across all devices
- **Static Export**: Configured for static site generation
- **Smooth Animations**: Powered by Framer Motion
- **SEO Optimized**: Meta tags and semantic HTML

## Pages

- **Home**: Hero section with animated background, services overview, and call-to-action
- **About**: Company story, team showcase with animated tooltips, values, and statistics
- **Services**: Detailed service offerings with Background Boxes component
- **Portfolio**: Project showcase with 123+ completed works
- **Contact**: Contact form and company information

## Tech Stack

- **Framework**: Next.js 14.2.18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Custom components with shadcn/ui patterns
- **Icons**: Lucide React
- **Fonts**: Special Elite (headings), Karla (body text)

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

```bash
npm run build
```

This will generate a static export in the `out` directory.

## Project Structure

```
skyline-architects/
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
│   │   ├── animated-tooltip.tsx
│   │   ├── background-boxes.tsx
│   │   ├── background-paths.tsx
│   │   └── button.tsx
│   ├── Footer.tsx        # Footer component
│   └── Navbar.tsx        # Navigation component
├── lib/                  # Utility functions
│   └── utils.ts         # Helper functions
├── public/              # Static assets
├── next.config.js       # Next.js configuration
├── tailwind.config.ts   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies
```

## Color Palette

- **Primary**: #36454F (Charcoal)
- **Dark**: #1F2A30 (Charcoal Dark)
- **Light**: #5A7080 (Charcoal Light)
- **Accent shades**: From #E8ECEF to #0A0E10

## Typography

- **Headings**: Special Elite (monospace display font)
- **Body**: Karla (clean, modern sans-serif)

## Business Information

- **Name**: Skyline Architects
- **Location**: South Extension, Delhi NCR, India
- **Phone**: +91-11-37491087, +91-8890770762
- **Email**: contact@skylinearchitec@outlook.com
- **Experience**: 14 years
- **Team**: 13 professionals
- **Projects**: 123+ completed
- **Specialties**: Commercial Spaces, Hospitality Design, Educational Spaces

## Customization

### Colors
Edit `tailwind.config.ts` to modify the color scheme.

### Typography
Update font imports in `app/layout.tsx` and `tailwind.config.ts`.

### Content
Modify page content in respective files under the `app` directory.

## Deployment

This project is configured for static export. Deploy the `out` directory to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## License

Copyright © 2025 Skyline Architects. All rights reserved.

## Support

For questions or support, contact: contact@skylinearchitec@outlook.com
