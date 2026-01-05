# Hauz Khas Construction Consultants - Next.js Website

A modern, production-ready website built with Next.js 14, TypeScript, and Tailwind CSS for Hauz Khas Construction Consultants, a premier architecture firm in Rohini with 16 years of excellence.

## Design Philosophy

This website follows art-driven UI design principles with:

- **Color Scheme**: Cream/Ivory theme (#fffdd0 primary, #f5f5dc ivory, #2a2820 dark)
- **Typography**:
  - Headings: "Libre Caslon Text" (serif)
  - Body: "PT Sans" (sans-serif)
- **Visual Identity**: Neo-classical elegance with modern interactions

## Features

### Pages
- **Homepage**: Hero section with Background Boxes animation, services overview, stats, and CTAs
- **About**: Company story, team showcase with Animated Tooltips, milestones timeline
- **Services**: Detailed service pages for Urban Planning, Hospitality Design, Educational Spaces, Interior Architecture
- **Portfolio**: Filterable project gallery with 9 featured projects
- **Contact**: Contact form, business information, FAQs

### UI Components
- **Background Boxes**: Interactive animated grid for hero sections
- **Animated Tooltip**: Elegant team member hover cards
- **Background Paths**: Flowing SVG path animations
- **Button**: Versatile button component with variants
- **Navbar**: Responsive navigation with scroll effects
- **Footer**: Comprehensive site footer with contact info

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge, class-variance-authority

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

```bash
# Build for production
npm run build
```

The static site will be generated in the `out/` directory (configured with `output: 'export'`).

### Production

```bash
# Start production server
npm start
```

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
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
│   └── ui/
│       ├── background-boxes.tsx
│       ├── animated-tooltip.tsx
│       ├── background-paths.tsx
│       └── button.tsx
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── package.json
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
└── tsconfig.json          # TypeScript configuration
```

## Business Information

- **Name**: Hauz Khas Construction Consultants
- **Location**: Rohini, Delhi NCR
- **Experience**: 16 years
- **Projects**: 53+ completed
- **Area Designed**: 368,665 sq.ft
- **Team**: 12 professionals including 8 licensed architects
- **Specializations**: Urban Planning, Hospitality Design, Educational Spaces, Interior Architecture
- **Design Style**: Neo-Classical
- **Philosophy**: Creating spaces that blend functionality with aesthetic appeal

### Contact

- **Office**: +91-11-67865104
- **Mobile**: +91-8770860208
- **Email**: contact@hauzkhasconstru@yahoo.com
- **Hours**: Mon-Fri 10AM-6PM, Sat 10AM-2PM

### Credentials

- Council of Architecture: CA/31208/2007
- IGBC Certified Professional Member (since 2020)
- JK AYA Designer of the Year (2023)

## Design Features

### Color Palette

Custom cream/ivory theme defined in Tailwind config:

- Cream: `#fffdd0` (primary brand color)
- Ivory: `#f5f5dc` (secondary backgrounds)
- Dark: `#2a2820` (text and accents)

### Typography Scale

Responsive typography using clamp() for fluid sizing:

- Display: 3rem - 6rem
- H1: 2.5rem - 4rem
- H2: 2rem - 3rem
- H3: 1.5rem - 2rem
- Body: 1rem - 1.125rem

### Animations

- Scroll-triggered reveal animations
- Hover interactions on cards and buttons
- Framer Motion for smooth page transitions
- Background Boxes interactive grid
- Animated Tooltip spring physics
- Background Paths flowing SVG animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Static site generation for optimal performance
- Image optimization with Next.js Image component
- CSS-in-JS with Tailwind for minimal bundle size
- Lazy loading for images and components

## Deployment

This site is configured for static export and can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

The `next.config.js` includes `output: 'export'` for static site generation.

## License

© 2024 Hauz Khas Construction Consultants. All rights reserved.

---

Built with attention to detail and architectural precision.
