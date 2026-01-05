# Blueprint Architects - Next.js 14 Website

A modern, elegant architectural firm website built with Next.js 14, TypeScript, and Tailwind CSS featuring a Navy Blue/Cobalt color scheme.

## Project Overview

Blueprint Architects is an architectural firm based in Dwarka, Delhi NCR with 18 years of experience specializing in Educational Spaces and Healthcare Architecture. This website showcases their portfolio, services, and provides an elegant platform for client engagement.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI primitives
- **Animations**: Framer Motion
- **3D Graphics**: Three.js with React Three Fiber
- **Icons**: Lucide React
- **Typography**: Libre Baskerville (serif) + Work Sans (sans-serif)

## Design System

### Color Scheme
- **Primary**: Navy Blue (#0047AB)
- **Secondary**: Cobalt Blue shades
- **Accent**: Variations of navy and cobalt

### Typography
- **Headings**: Libre Baskerville (serif)
- **Body**: Work Sans (sans-serif)

### UI Components
- **Background Boxes**: Interactive animated background element
- **Dotted Surface**: 3D particle wave animation
- **Custom Buttons**: Navy/Cobalt themed with hover effects

## Pages

1. **Home** (`/`)
   - Hero section with animated background
   - About preview
   - Featured projects
   - Services overview
   - Call-to-action

2. **About** (`/about`)
   - Company story
   - Credentials (57+ projects, 18 years, 13 team members)
   - Core values
   - Mission and vision

3. **Services** (`/services`)
   - Educational Spaces
   - Healthcare Architecture
   - Process overview
   - Why choose us section

4. **Portfolio** (`/portfolio`)
   - Project showcase grid
   - Statistics
   - Project categories
   - Call-to-action

5. **Contact** (`/contact`)
   - Contact information
   - Contact form
   - Office location and hours
   - Interactive elements

## Project Structure

```
blueprint-architects/
├── app/
│   ├── layout.tsx          # Root layout with fonts and providers
│   ├── page.tsx            # Home page
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   ├── contact/
│   │   └── page.tsx        # Contact page
│   └── globals.css         # Global styles
├── components/
│   ├── layout/
│   │   ├── navbar.tsx      # Navigation component
│   │   └── footer.tsx      # Footer component
│   ├── providers/
│   │   └── theme-provider.tsx  # Theme provider wrapper
│   └── ui/
│       ├── button.tsx      # Button component
│       ├── background-boxes.tsx  # Animated background
│       └── dotted-surface.tsx    # 3D particle animation
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── public/
│   └── images/             # Image assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd blueprint-architects/website
```

2. Install dependencies:
```bash
npm install
```

3. Copy images to the public directory:
```bash
# Copy images from assets/images/ to public/images/
cp -r assets/images/* public/images/
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build the project for production:
```bash
npm run build
```

This will generate a static export in the `out/` directory.

### Start Production Server

After building:
```bash
npm start
```

## Key Features

### Animations
- Framer Motion for page transitions and element animations
- Three.js 3D particle wave background
- Interactive background boxes with hover effects
- Smooth scroll animations

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly navigation

### Performance
- Static site generation (SSG)
- Image optimization with Next.js Image component
- Code splitting
- Lazy loading components

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- High contrast ratios (WCAG AA compliant)

## Color Palette

```css
/* Navy Blue Shades */
--navy-50: #e6f1ff
--navy-500: #0047AB (Primary)
--navy-700: #00337d
--navy-900: #001f4f
--navy-950: #001538

/* Cobalt Blue Shades */
--cobalt-50: #e8f4f8
--cobalt-500: #0047AB (Secondary)
--cobalt-700: #184876
--cobalt-900: #0c2446
```

## Business Information

- **Name**: Blueprint Architects
- **Location**: Dwarka, Delhi NCR
- **Phone**: +91-11-75623417
- **Email**: info@blueprintarchit.com
- **Experience**: 18 years
- **Team Size**: 13 professionals
- **Projects**: 57+ completed
- **Specializations**: Educational Spaces, Healthcare Architecture

## Component Details

### Background Boxes
- Interactive grid animation
- Navy/Cobalt color scheme
- Hover effects on individual cells
- Transforms and skews for depth

### Dotted Surface
- Three.js particle system
- Wave animation using sine functions
- Responsive to viewport size
- Theme-aware colors

### Button Component
- Multiple variants (default, outline, secondary, ghost)
- Size options (sm, lg, icon)
- Accessible and keyboard navigable
- Radix UI Slot for composition

## Deployment

This project is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

Simply run `npm run build` and deploy the `out/` directory.

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## License

Copyright © 2025 Blueprint Architects. All rights reserved.

## Support

For questions or issues, contact: info@blueprintarchit.com
