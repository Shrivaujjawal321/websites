# Sanjay Verma Architectural Services - Modern Website

A modern, responsive website built with Next.js 14, TypeScript, and Tailwind CSS featuring a sophisticated Payne's Gray color scheme and custom UI components.

## Features

- **Modern UI/UX Design**: Sophisticated Payne's Gray color scheme with custom typography (Neuton + Chivo)
- **Advanced UI Components**:
  - Background Paths - Animated SVG path backgrounds
  - Vortex - Particle-based animation effects
  - Custom Button components with variants
- **Fully Responsive**: Mobile-first design that works on all devices
- **Static Export**: Configured for static site generation with `output: 'export'`
- **Smooth Animations**: Framer Motion for fluid, professional animations
- **Modern Architecture**: Next.js 14 App Router with TypeScript
- **SEO Optimized**: Proper meta tags and semantic HTML

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **UI Components**: Custom components with shadcn/ui patterns
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Neuton, Chivo)

## Color Theme - Payne's Gray

```css
Primary: #536878 (Sophisticated dark bluish-gray)
Dark: #354552 (Deep charcoal)
Light: #7A94A8 (Light accent)
```

## Pages

1. **Home** - Hero section with Background Paths, services overview, stats with Vortex effect, featured projects
2. **About** - Company story, values, credentials, and achievements
3. **Services** - Detailed service offerings including Heritage Conservation, Residential Design, and Commercial Spaces
4. **Portfolio** - Filterable project gallery with categories
5. **Contact** - Contact form and business information

## Installation & Setup

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation Steps

1. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

3. **Open browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build static export
npm run build

# The output will be in the 'out' directory
```

### Project Structure

```
website/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI components
│   │   ├── background-paths.tsx
│   │   ├── vortex.tsx
│   │   └── button.tsx
│   ├── navbar.tsx        # Navigation component
│   └── footer.tsx        # Footer component
├── lib/                  # Utility functions
│   └── utils.ts          # Helper utilities
├── public/               # Static assets
│   └── assets/
│       └── images/       # Image assets
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Project dependencies
```

## Custom UI Components

### Background Paths
Animated SVG path backgrounds that create a sophisticated, flowing design element.

```tsx
<BackgroundPaths
  title="Your Title"
  subtitle="Your subtitle"
  buttonText="Click Me"
  buttonHref="/link"
/>
```

### Vortex
Particle-based animation effect creating dynamic visual interest.

```tsx
<Vortex
  backgroundColor="#536878"
  rangeY={800}
  particleCount={500}
  baseHue={200}
>
  {/* Your content */}
</Vortex>
```

## Business Information

- **Name**: Sanjay Verma Architectural Services
- **Location**: Mayur Vihar, Delhi NCR
- **Phone**: +91-11-23761837
- **Email**: contact@sanjayvermaarch@gmail.com
- **Experience**: 24 Years
- **Projects**: 29+ Completed
- **Team**: 5 Professionals

## Services

1. **Heritage Conservation** - Historical building restoration and preservation
2. **Residential Design** - Custom home design and renovations
3. **Commercial Spaces** - Office buildings, retail, and mixed-use developments

## Design Philosophy

This website embodies the design principles from the system message:

- **Distinctive Typography**: Neuton (headings) + Chivo (body) for character-rich, expressive text
- **Opinionated Color Palette**: Payne's Gray theme - sophisticated and unique
- **Purposeful Motion**: Framer Motion animations that enhance storytelling
- **Spatial Design**: Layered backgrounds with gradients and sophisticated dark sections
- **Accessibility**: WCAG AA compliant color contrasts and semantic HTML

## Development Notes

- The website uses Next.js 14's App Router for modern routing
- Static export is enabled via `output: 'export'` in next.config.js
- Images are set to `unoptimized: true` for static export compatibility
- Custom Tailwind theme extends with Payne's Gray colors
- Framer Motion provides smooth, professional animations
- All pages are fully responsive with mobile-first design

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Sanjay Verma Architectural Services. All rights reserved.

## Support

For any issues or questions about the website, please contact the development team or refer to the Next.js documentation at [nextjs.org/docs](https://nextjs.org/docs).
