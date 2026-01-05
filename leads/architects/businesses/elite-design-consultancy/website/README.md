# Elite Design Consultancy - Modern Next.js Website

A stunning, production-ready website for Elite Design Consultancy, featuring cutting-edge UI components and a modern design aesthetic.

## Design Philosophy

This website follows bold, intentional UI design principles:
- **Typography**: Quicksand for headings (distinctive, friendly), Hind for body (clean, readable)
- **Color Scheme**: Jade Green (#00a86b) with Seafoam accents (#71d9b3) - evoking nature, growth, and sustainability
- **Components**: Custom animated components that create memorable user experiences
- **Accessibility**: WCAG AA compliant with high contrast ratios

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **UI Components**:
  - Vortex (Hero sections)
  - Interactive Icon Cloud (Services)
  - Animated Grid Pattern (Portfolio)

## Features

- **Dynamic Hero Section**: Mesmerizing Vortex animation with custom jade green color scheme
- **Interactive Services**: 3D icon cloud showcasing architectural tools and technologies
- **Portfolio Grid**: Animated grid pattern background with project showcases
- **Responsive Design**: Mobile-first approach with seamless responsive layouts
- **SEO Optimized**: Complete meta tags and semantic HTML
- **Type Safe**: Full TypeScript implementation
- **Static Export**: Configured for static site generation

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and theme
│   ├── page.tsx            # Home page with Vortex hero
│   ├── about/page.tsx      # About page
│   ├── services/page.tsx   # Services page
│   ├── portfolio/page.tsx  # Portfolio with AnimatedGridPattern
│   ├── contact/page.tsx    # Contact form
│   └── globals.css         # Global styles
├── components/
│   ├── ui/
│   │   ├── vortex.tsx                    # Particle animation component
│   │   ├── interactive-icon-cloud.tsx    # 3D icon cloud
│   │   └── animated-grid-pattern.tsx     # Animated grid background
│   ├── navbar.tsx          # Main navigation
│   ├── footer.tsx          # Site footer
│   └── theme-provider.tsx  # Theme context
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── package.json
├── next.config.js          # Next.js config with static export
├── tailwind.config.ts      # Custom Tailwind theme
└── tsconfig.json           # TypeScript config
```

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Key Pages

### Home (/)
- Vortex animated hero with jade green particles
- Stats section highlighting 23+ years experience
- Services overview with Interactive Icon Cloud
- Portfolio preview with Animated Grid Pattern
- CTA sections

### About (/about)
- Company story and history
- Design philosophy (6 principles)
- Mission and vision
- Timeline of milestones
- Professional credentials

### Services (/services)
- Heritage Conservation details
- Hospitality Design overview
- Process breakdown (5 steps)
- Project statistics
- Client-centric approach

### Portfolio (/portfolio)
- 6 featured projects
- Category breakdown (Residential, Commercial, Institutional)
- Project highlights
- Animated grid background

### Contact (/contact)
- Complete contact form
- Office information
- Business hours
- FAQ section
- Direct call CTA

## Business Information

- **Company**: Elite Design Consultancy
- **Location**: Okhla, Delhi NCR, India
- **Experience**: 23+ years
- **Projects**: 46+ completed
- **Total Area**: 478,045 sq.ft
- **Team**: 10 professionals
- **Specialties**: Heritage Conservation, Hospitality Design
- **Registration**: CA/90996/1998
- **Memberships**: IIA, IGBC, IIID

## Contact Details

- **Office**: +91-11-52169399
- **Mobile**: +91-9827602156
- **Email**: info@elitedesigncons.com
- **Projects**: projects@elitedesignconsultancy.com

## Design Components

### Vortex
- Custom particle system with simplex noise
- Jade green color scheme (baseHue: 158)
- Smooth animations with glow effects
- Used in hero sections

### Interactive Icon Cloud
- 3D rotating icon cloud
- Architecture and design tool icons
- Interactive on hover
- Theme-aware rendering

### Animated Grid Pattern
- SVG-based grid with animated squares
- Fade in/out animations
- Configurable opacity and duration
- Perfect for backgrounds

## Color Palette

- **Primary Jade**: #00a86b
- **Seafoam**: #71d9b3
- **Light Background**: #f0faf6
- **Text**: Gray-900 to Gray-600
- **Accents**: Jade variations (50-900)

## Fonts

- **Quicksand**: Headings (300-700 weights)
- **Hind**: Body text (300-700 weights)
- Both loaded via Google Fonts with variable font support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Elite Design Consultancy. All rights reserved.
