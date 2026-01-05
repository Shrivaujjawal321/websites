# Urban Design Workshop - Modern Architecture Website

A stunning, modern Next.js 14 website for Urban Design Workshop, a 19-year-old architecture firm based in Saket, Delhi NCR. The website showcases their architectural excellence with a unique Razzmatazz color scheme and advanced UI components.

## Features

- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Unique Design**: Vibrant Razzmatazz (magenta-pink) color scheme (#E3256B)
- **Custom Typography**: Cormorant Garamond for headings, Nunito for body text
- **Advanced Animations**: Framer Motion for smooth, purposeful animations
- **Innovative UI Components**:
  - Background Boxes - Interactive grid with hover effects
  - Background Paths - Flowing animated SVG patterns
  - Animated Grid - Dynamic grid pattern overlay
- **Fully Responsive**: Optimized for all device sizes
- **Static Export**: Configured for static site generation
- **SEO Optimized**: Proper meta tags and semantic HTML

## Pages

1. **Home** - Hero section with background boxes, services overview, testimonials
2. **About** - Company story, philosophy, milestones, awards, credentials
3. **Services** - Detailed service offerings with deliverables and process
4. **Portfolio** - Project showcase with categorization
5. **Contact** - Contact form, information, FAQs, business hours

## Design Philosophy

The website embodies the firm's design philosophy of "Creating spaces that blend functionality with aesthetic appeal" through:

- Bold, intentional color choices (Razzmatazz theme)
- Artistic, non-generic UI components
- Purposeful animations that enhance storytelling
- Clean, accessible execution with strong visual identity
- WCAG AA compliant color contrasts

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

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

This creates an optimized production build with static export in the `out` directory.

## Project Structure

```
urban-design-workshop/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles and theme
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── ui/
│       ├── background-boxes.tsx    # Interactive grid component
│       ├── background-paths.tsx    # Animated paths component
│       ├── animated-grid.tsx       # Grid pattern overlay
│       └── button.tsx              # Button component
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## Color Palette

### Razzmatazz Theme
- **Primary**: `#E3256B` - Vibrant magenta-pink
- **Dark**: `#B31B54` - Deep magenta
- **Light**: `#F06292` - Light pink accents
- **50-900 Scale**: Complete color range for flexibility

## Typography

- **Headings**: Cormorant Garamond (Serif) - Elegant and distinctive
- **Body**: Nunito (Sans-serif) - Clean and readable
- **Responsive**: Fluid typography using clamp()

## Key Technologies

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Components**: Radix UI primitives
- **Utilities**: clsx, tailwind-merge, class-variance-authority

## Business Information

- **Firm**: Urban Design Workshop
- **Location**: Saket, Delhi NCR
- **Experience**: 19 years
- **Projects**: 100+ completed projects
- **Total Area**: 133,424 sq.ft
- **Team**: 5 professionals, 4 licensed architects
- **Specializations**:
  - Sustainable Architecture
  - Healthcare Architecture
  - Interior Architecture
  - Hospitality Design

### Contact Details
- **Office**: +91-11-32845958
- **Mobile**: +91-8783290187
- **Email**: contact@urbandesignwork@rediffmail.com

### Professional Memberships
- IIA (Associate Member since 2010)
- IIID (Member since 2020)
- IGBC (Certified Professional Member since 2020)
- COA Registration: CA/94050/2015

### Awards
- Trends Excellence Award for Architecture (2024)
- JK AYA Designer of the Year (2023)
- IIA Award for Excellence in Architecture (2018)

## Customization

### Changing Colors

Edit `tailwind.config.ts` to modify the Razzmatazz color palette or add new colors.

### Adding New Components

UI components follow the shadcn/ui pattern. Add new components in `components/ui/` directory.

### Modifying Content

All page content is in the respective `page.tsx` files under the `app/` directory.

## Performance

- Static site generation for optimal performance
- Optimized images (unoptimized set to true for static export)
- Code splitting and lazy loading
- Minimal JavaScript bundle size

## Accessibility

- WCAG AA compliant color contrasts
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- Reduced motion support in animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - Urban Design Workshop

## Credits

Developed with a focus on bold, intentional design that stands out from generic templates. Every design choice serves the brand narrative while maintaining clean, accessible execution.

---

**Urban Design Workshop** - Designing Your Dreams
