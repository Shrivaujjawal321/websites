# Elite Interior Architects - Next.js Website

## Project Overview

A modern, production-ready Next.js 14 website for Elite Interior Architects, featuring cutting-edge UI components and a sophisticated design system tailored to the architectural industry.

## Design Philosophy

This website follows art-driven UI design principles:

- **Bold Typography**: Merriweather (headings) paired with Fira Sans (body)
- **Distinctive Color Scheme**: Prussian Blue (#003153) and Deep Ocean (#1a5276) with Light Blue (#e8f4f8) accents
- **Advanced Animations**: Canvas Reveal, Pulse Beams, and Animated Grid Pattern effects
- **Contextual Design**: Every element serves the brand narrative of architectural excellence

## Technical Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion
- **3D Graphics**: Three.js with React Three Fiber
- **Icons**: Lucide React
- **Build**: Static Site Generation (output: 'export')

## Color Palette

```css
--prussian: #003153     /* Primary - Headers, Backgrounds */
--ocean: #1a5276        /* Secondary - Accents, CTAs */
--light: #e8f4f8        /* Light - Text on dark, Backgrounds */
```

## Typography

- **Headings**: Merriweather (serif) - Bold, authoritative
- **Body**: Fira Sans (sans-serif) - Clean, readable

## Pages

### 1. Home (/)
- **Hero**: Canvas Reveal Effect with animated dots
- **Stats**: 19+ years, 44+ projects, 4 awards, 6 professionals
- **Services Overview**: 4 core services
- **Why Choose Us**: Key differentiators
- **CTA**: Schedule consultation

### 2. About (/about)
- **Hero**: Pulse Beams animation with interconnected nodes
- **Story**: Company history and evolution
- **Philosophy**: 6 design principles
- **Mission & Vision**: Clear objectives
- **Milestones**: Timeline from 2005 to present
- **Awards**: 3 major industry awards
- **Credentials**: COA registration, IGBC, IIA memberships

### 3. Services (/services)
- **Hero**: Clean introduction
- **Services**: 4 detailed service offerings
  - Residential Design
  - Educational Spaces
  - Healthcare Architecture
  - Heritage Conservation
- **Process**: 5-step workflow
- **Approach**: 4 key methodologies
- **Statistics**: Project breakdown by type

### 4. Portfolio (/portfolio)
- **Hero**: Animated Grid Pattern background
- **Filter**: Category-based project filtering
- **Projects**: 6 featured projects with details
- **Stats**: Impact metrics
- **Testimonial**: Client feedback
- **CTA**: Start new project

### 5. Contact (/contact)
- **Hero**: Simple, clear messaging
- **Form**: Comprehensive contact form with validation
  - Name, Email, Phone (required)
  - Project Type, Location, Budget
  - Message (required)
- **Contact Info**: Address, phone, email, hours
- **FAQ**: 4 common questions
- **Map**: Location placeholder

## UI Components

### 1. Canvas Reveal Effect
- **Technology**: Three.js shader-based dot matrix
- **Usage**: Home page hero
- **Colors**: Prussian Blue gradient
- **Animation**: Timed reveal with opacity transitions

### 2. Pulse Beams
- **Technology**: Framer Motion with SVG gradients
- **Usage**: About page hero
- **Animation**: Infinite looping beam pulses
- **Colors**: Custom Prussian/Ocean/Light gradient

### 3. Animated Grid Pattern
- **Technology**: Framer Motion with dynamic SVG
- **Usage**: Portfolio page hero
- **Animation**: Random square fade in/out
- **Effect**: Dotted surface with radial mask

## Shared Components

### Navbar
- Fixed position with backdrop blur
- Responsive mobile menu
- Smooth color transitions
- Active route indicators

### Footer
- 4-column grid layout
- Contact information
- Quick links
- Professional affiliations
- Copyright and stats

## Project Structure

```
website/
├── app/
│   ├── layout.tsx           # Root layout with fonts
│   ├── globals.css          # Global styles
│   ├── page.tsx             # Home page
│   ├── about/
│   │   └── page.tsx         # About page
│   ├── services/
│   │   └── page.tsx         # Services page
│   ├── portfolio/
│   │   └── page.tsx         # Portfolio page
│   └── contact/
│       └── page.tsx         # Contact page
├── components/
│   ├── navbar.tsx           # Navigation component
│   ├── footer.tsx           # Footer component
│   └── ui/
│       ├── canvas-reveal-effect.tsx
│       ├── pulse-beams.tsx
│       └── animated-grid-pattern.tsx
├── lib/
│   └── utils.ts             # Utility functions (cn)
├── public/
│   └── favicon.svg          # Site favicon
├── package.json             # Dependencies
├── next.config.js           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.ts       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── README.md                # Project documentation
```

## Business Information

### Company Details
- **Name**: Elite Interior Architects
- **Tagline**: Where Vision Meets Structure
- **Location**: Punjabi Bagh, Delhi NCR
- **Experience**: 19+ years
- **Projects**: 44+ completed
- **Area**: 171,825 sq.ft designed

### Contact
- **Office**: +91-11-55246096
- **Mobile**: +91-7050302046
- **Email**: info@eliteinteriorar.com
- **Projects**: projects@eliteinteriorarchitects.com

### Credentials
- **COA Registration**: CA/30075/2013
- **IGBC**: Certified Professional Member (2020)
- **IIA**: Associate Member (2015)

### Awards
- GRIHA Exemplary Performance Award (2024)
- Trends Excellence Award for Architecture (2018)
- HUDCO Design Award (2021)

## Getting Started

### Installation
```bash
cd website
npm install
```

### Development
```bash
npm run dev
```
Opens at http://localhost:3000

### Production Build
```bash
npm run build
```
Generates static files in `out/` directory

### Deployment
The site is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## Features

- Fully responsive design (mobile, tablet, desktop)
- Static site generation for optimal performance
- SEO optimized with metadata
- Accessibility considerations (WCAG AA)
- Modern animations with performance in mind
- Type-safe with TypeScript
- Component-based architecture
- Custom design system with Tailwind
- Production-ready code

## Design Highlights

1. **No Generic Templates**: Every component is custom-designed
2. **Brand-Specific**: Colors, typography, and animations reflect architectural excellence
3. **Performance**: Optimized animations with reduced motion support
4. **Accessibility**: Proper contrast ratios and semantic HTML
5. **Visual Identity**: Distinctive Prussian Blue color scheme
6. **Storytelling**: Each page tells part of the company narrative

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Dependencies

### Production
- react ^18.3.1
- react-dom ^18.3.1
- next ^14.2.5
- framer-motion ^11.3.19
- three ^0.166.1
- @react-three/fiber ^8.16.8
- lucide-react ^0.414.0
- clsx ^2.1.1
- tailwind-merge ^2.4.0

### Development
- typescript ^5.5.4
- @types/node ^20.14.12
- @types/react ^18.3.3
- @types/react-dom ^18.3.0
- tailwindcss ^3.4.7
- postcss ^8.4.40
- autoprefixer ^10.4.19
- eslint ^8.57.0
- eslint-config-next ^14.2.5

## Notes

- All components are client-side ("use client") for animations
- Three.js shaders require WebGL support
- Static export enabled for hosting flexibility
- Images are unoptimized for static export
- Custom fonts loaded from Google Fonts
- No runtime API dependencies

## Future Enhancements

- Add actual project images
- Implement image optimization with next/image alternatives
- Add blog section for architectural insights
- Integrate contact form backend
- Add Google Maps integration
- Implement project detail pages
- Add image galleries for projects
- Add animations on scroll
- Implement dark mode toggle
- Add loading states and skeleton screens

---

Built with attention to detail and architectural precision.
