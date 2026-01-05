# Modern Architecture Studio - Next.js Website

A modern, production-ready website built with Next.js 14, featuring stunning UI components and a bold amber/gold color scheme.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Three.js** for 3D effects
- **Custom UI Components**:
  - Background Boxes (Hero section)
  - Animated Grid Pattern (Services section)
  - Dotted Surface (Portfolio section)
- **Responsive Design** - Mobile-first approach
- **SEO Optimized** - Meta tags and semantic HTML
- **Static Export** ready for deployment

## Design Specifications

### Color Scheme
- **Primary Amber**: `#ffbf00`
- **Gold**: `#ffd700`
- **Dark Background**: `#1a1708`
- **Dark Light**: `#2d2610`

### Typography
- **Headings**: Playfair Display SC (serif)
- **Body**: Cantarell (sans-serif)

### UI Components
1. **Background Boxes** - Interactive grid with hover effects on hero section
2. **Animated Grid Pattern** - Subtle animated grid on services page
3. **Dotted Surface** - 3D wave animation on portfolio page

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with navigation
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   ├── theme-provider.tsx  # Theme context provider
│   └── ui/
│       ├── background-boxes.tsx
│       ├── animated-grid-pattern.tsx
│       └── dotted-surface.tsx
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies

```

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Visit `http://localhost:3000` to view the website.

### Build for Production

```bash
# Create production build
npm run build
```

This will generate static files in the `out/` directory ready for deployment.

### Preview Production Build

```bash
# Start production server
npm start
```

## Pages

### Home (`/`)
- Hero section with Background Boxes component
- Statistics showcase
- Services overview
- Why choose us section
- Client testimonial
- Call-to-action

### About (`/about`)
- Company story
- Design philosophy
- Mission and vision
- Milestones timeline
- Credentials and affiliations
- Awards and recognition

### Services (`/services`)
- Services overview with Animated Grid Pattern
- Detailed service descriptions:
  - Urban Planning
  - Sustainable Architecture
  - Residential Design
  - Interior Architecture
- Process breakdown
- Project statistics

### Portfolio (`/portfolio`)
- Project showcase with Dotted Surface background
- Category filters (All, Residential, Commercial, Institutional)
- Project cards with images and details
- Impact statistics

### Contact (`/contact`)
- Contact information
- Interactive contact form
- Business hours
- FAQ section
- Map placeholder

## Business Information

**Modern Architecture Studio**
- Location: Karol Bagh, Delhi NCR, India
- Experience: 16+ years
- Projects: 56+ completed
- Team: 12 professionals
- Registration: CA/69158/1998

**Contact:**
- Office: +91-11-24555665
- Mobile: +91-8813288293
- Email: info@modernarchitect.com
- Projects: projects@modernarchitecturestudio.com

**Specializations:**
- Urban Planning
- Sustainable Architecture
- Residential Design
- Interior Architecture

## Dependencies

### Core
- react: ^18.2.0
- react-dom: ^18.2.0
- next: 14.2.3

### UI & Animation
- framer-motion: ^11.2.6
- three: ^0.164.1
- next-themes: ^0.3.0
- lucide-react: ^0.379.0

### Styling
- tailwindcss: ^3.4.3
- clsx: ^2.1.1
- tailwind-merge: ^2.3.0

### Development
- typescript: ^5.4.5
- @types/node: ^20.12.12
- @types/react: ^18.3.2
- @types/three: ^0.164.0

## Design Philosophy

This website follows a bold, art-driven UI design philosophy:

1. **Typography**: Expressive character-rich typefaces (Playfair Display SC + Cantarell)
2. **Color**: Distinctive amber/gold color scheme that stands out
3. **Motion**: Purposeful animations that enhance storytelling
4. **Backgrounds**: Layered, dynamic backgrounds with depth
5. **Accessibility**: WCAG AA compliant with proper contrast ratios

## Deployment

The website is configured for static export (`output: 'export'` in `next.config.js`), making it compatible with:

- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting service

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2024 Modern Architecture Studio. All rights reserved.
