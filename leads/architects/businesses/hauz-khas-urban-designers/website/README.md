# Hauz Khas Urban Designers - Modern Next.js 14 Website

A stunning, production-ready website for Hauz Khas Urban Designers, featuring modern animations and beautiful UI components.

## Features

- **Modern Stack**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Stunning Animations**: Framer Motion with custom UI components (Vortex, Background Paths, Pulse Beams)
- **Burgundy/Maroon Color Scheme**: Premium design with #800020 primary, #722f37 maroon, #faf5f5 light
- **Custom Typography**: "Antic Slab" for headings, "Nunito Sans" for body text
- **Fully Responsive**: Mobile-first design optimized for all devices
- **Static Export**: Configured for static site generation with `output: 'export'`

## Project Structure

```
website/
├── app/
│   ├── layout.tsx           # Root layout with fonts and navigation
│   ├── page.tsx             # Homepage with Vortex hero
│   ├── about/page.tsx       # About page with Background Paths
│   ├── services/page.tsx    # Services page
│   ├── portfolio/page.tsx   # Portfolio showcase
│   ├── contact/page.tsx     # Contact page with Pulse Beams
│   └── globals.css          # Global styles and Tailwind directives
├── components/
│   ├── navbar.tsx           # Sticky navigation with scroll effects
│   ├── footer.tsx           # Site footer with contact info
│   └── ui/
│       ├── vortex.tsx       # Animated particle vortex background
│       ├── background-paths.tsx  # Animated path background
│       ├── pulse-beams.tsx  # Animated connection beams
│       └── button.tsx       # Reusable button component
├── lib/
│   └── utils.ts             # Utility functions (cn helper)
├── public/                  # Static assets
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## Design Specifications

### Color Palette
- **Primary Burgundy**: `#800020` - Main brand color
- **Maroon**: `#722f37` - Secondary accents
- **Light**: `#faf5f5` - Background and text on dark
- Full color scale available in Tailwind config (burgundy-50 to burgundy-950)

### Typography
- **Headings**: Antic Slab (serif) - Bold, impactful
- **Body**: Nunito Sans - Clean, readable

### UI Components
1. **Vortex**: Animated particle system for hero sections
2. **Background Paths**: Flowing line animations for about page
3. **Pulse Beams**: Connection animation for contact page

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\hauz-khas-urban-designers\website"
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This will create an optimized static export in the `out/` directory.

## Pages Overview

### Homepage (/)
- Vortex animated hero with call-to-action
- Services overview cards
- Why choose us section
- Call-to-action banner

### About (/about)
- Background Paths animated hero
- Company story and history
- Design philosophy
- Mission and vision
- Milestones timeline
- Credentials and awards

### Services (/services)
- Comprehensive service descriptions
- Process breakdown
- Deliverables list
- Project statistics
- Call-to-action

### Portfolio (/portfolio)
- Project showcase grid
- Category breakdown
- Statistics section
- Sample projects with images

### Contact (/contact)
- Pulse Beams animated hero
- Contact information cards
- Interactive contact form
- FAQ section
- Social media links

## Business Information

**Company**: Hauz Khas Urban Designers
**Location**: Defence Colony, Delhi NCR
**Experience**: 22 years
**Projects**: 101+ completed
**Specializations**: Residential Design, Landscape Architecture, Educational Spaces
**Philosophy**: Human-centric design focused on user experience

**Contact**:
- Phone: +91-11-25876940
- Mobile: +91-9836284776
- Email: info@hauzkhasurbande.com

## Technologies Used

- **Framework**: Next.js 14.2.5
- **Language**: TypeScript 5.5.3
- **Styling**: Tailwind CSS 3.4.6
- **Animations**: Framer Motion 11.3.0
- **Icons**: Lucide React 0.408.0
- **Utilities**:
  - clsx 2.1.1
  - tailwind-merge 2.4.0
  - class-variance-authority 0.7.0
  - simplex-noise 4.0.1
  - @radix-ui/react-slot 1.1.0

## Design Philosophy

Following the UI aesthetics guidelines:
- **Bold, intentional design**: Every element serves the brand narrative
- **Art-driven approach**: Not generic or machine-generated
- **Character-rich typography**: Distinctive font choices (Antic Slab + Nunito Sans)
- **Sophisticated color palette**: Burgundy/maroon theme with accessible contrast
- **Purposeful animations**: Smooth, performant transitions using Framer Motion
- **Accessibility**: WCAG AA compliant color contrasts

## Performance Optimizations

- Static site generation for instant loading
- Optimized images with Next.js Image component
- Lazy loading for components
- Efficient CSS with Tailwind
- Minimal JavaScript bundle

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Copyright © 2024 Hauz Khas Urban Designers. All rights reserved.

---

Built with precision and attention to detail for Hauz Khas Urban Designers.
