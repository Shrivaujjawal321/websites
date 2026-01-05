# Pooja Verma Design & Build - Modern Architecture Website

A stunning Next.js 14 website for Pooja Verma Design & Build, an architectural firm specializing in Landscape Architecture and Hospitality Design. The site features a unique Sepia color scheme and advanced UI components for an engaging user experience.

## Features

- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Unique Design**: Warm vintage Sepia color theme (#704214 primary, #4A2C0D dark, #B8865A light accents)
- **Premium Typography**: Merriweather for headings, Work Sans for body text
- **Advanced UI Components**:
  - Vortex: Animated particle background for hero section
  - AnimatedTooltip: Interactive team member showcase
  - AnimatedGridPattern: Subtle animated background patterns
- **Fully Responsive**: Optimized for all device sizes
- **Static Export**: Configured for static site generation
- **Smooth Animations**: Powered by Framer Motion

## Pages

1. **Home** - Hero section with Vortex animation, services overview, team showcase, and statistics
2. **About** - Company story, values, timeline, and credentials
3. **Services** - Detailed information about Landscape Architecture and Hospitality Design services
4. **Portfolio** - Filterable project showcase with 6 featured projects
5. **Contact** - Contact form, location map, and business information

## Business Information

- **Company**: Pooja Verma Design & Build
- **Location**: Karol Bagh, Delhi NCR, India
- **Phone**: +91-11-92334344
- **Email**: info@poojavermadesig.com
- **Experience**: 23 Years
- **Projects Completed**: 132+
- **Team Size**: 12 Professionals
- **Specializations**: Landscape Architecture, Hospitality Design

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

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This will generate a static export in the `out` directory.

## Project Structure

```
website/
├── app/                    # Next.js 14 App Router
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI components
│   │   ├── vortex.tsx           # Vortex animation
│   │   ├── animated-tooltip.tsx # Team tooltips
│   │   └── animated-grid-pattern.tsx # Grid animation
│   ├── Navbar.tsx        # Navigation component
│   └── Footer.tsx        # Footer component
├── lib/                   # Utility functions
│   └── utils.ts          # cn() utility for className merging
├── public/               # Static assets
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## Technologies Used

- **Framework**: Next.js 14.2.18 with App Router
- **Language**: TypeScript 5.7.2
- **Styling**: Tailwind CSS 3.4.17
- **Animations**: Framer Motion 11.11.17
- **UI Effects**: Simplex Noise 4.0.3
- **Icons**: Lucide React 0.468.0
- **Utilities**: clsx, tailwind-merge

## Color Scheme

The website uses a warm vintage Sepia color palette:

- **Primary**: #704214 (sepia-600)
- **Dark**: #4A2C0D (sepia-800)
- **Light Accents**: #B8865A (sepia-500)
- **Background**: #FDF8F4 (sepia-50)
- **Text**: #2A1907 (sepia-950)

## Custom Features

### Vortex Background
The hero section features a mesmerizing particle animation using simplex noise for organic movement patterns.

### Animated Tooltips
Team member showcase with spring-physics-based interactive tooltips that rotate and translate on hover.

### Grid Pattern Animation
Subtle animated grid patterns in backgrounds using Framer Motion for sophisticated depth.

### Sepia Theme
Carefully crafted warm color palette that evokes trust, craftsmanship, and timeless design.

## Performance

- Static site generation for optimal loading speed
- Image optimization disabled for compatibility (can be re-enabled)
- Lazy loading for images and components
- Optimized animations with proper cleanup

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Pooja Verma Design & Build. All rights reserved.

## Contact

For questions or support, please contact:
- Email: info@poojavermadesig.com
- Phone: +91-11-92334344
- Location: Karol Bagh, Delhi NCR, India
