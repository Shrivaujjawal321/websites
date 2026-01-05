# Hauz Khas Design & Build - Next.js Website

A modern, production-ready website for Hauz Khas Design & Build, an architectural firm with 15 years of experience in Noida Sector 18.

## Design Philosophy

This website follows a bold, intentional, and deeply human design approach with:

- **Color Scheme**: TEAL / DARK CYAN (#008080 primary, #006666 dark cyan, #f0f9f9 light)
- **Typography**:
  - Headings: Lora (serif)
  - Body: Noto Sans (sans-serif)
- **UI Components**:
  - Canvas Reveal Effect (Hero section)
  - Vortex (Services page)
  - Pulse Beams (Contact page)

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, @react-three/fiber
- **UI Components**: Custom shadcn-style components
- **Icons**: Lucide React

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Homepage with Canvas Reveal hero
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services with Vortex
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio gallery
│   ├── contact/
│   │   └── page.tsx        # Contact with Pulse Beams
│   └── globals.css         # Global styles
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/
│       ├── canvas-reveal-effect.tsx
│       ├── vortex.tsx
│       └── pulse-beams.tsx
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── package.json
├── next.config.js
├── tsconfig.json
├── tailwind.config.ts
└── postcss.config.js
```

## Features

### Homepage
- Interactive Canvas Reveal Effect hero section
- Featured projects showcase
- Services overview
- Statistics and achievements
- Client testimonials
- Call-to-action sections

### About Page
- Company story and history
- Design philosophy
- Mission and vision
- Timeline of milestones
- Credentials and affiliations
- Awards and recognition

### Services Page
- Vortex background effect
- Detailed service descriptions:
  - Urban Planning
  - Sustainable Architecture
  - Residential Design
  - Heritage Conservation
- Process workflow
- Project statistics

### Portfolio Page
- Filterable project gallery
- 9 showcase projects
- Category filtering
- Project details and images
- Impact statistics

### Contact Page
- Pulse Beams animated background
- Contact information
- Interactive contact form
- Business hours
- FAQ section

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

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create static export
npm run build
```

The static site will be generated in the `out/` directory.

## Configuration

### Next.js Config
- Static export enabled (`output: 'export'`)
- Image optimization disabled for static export
- ESLint and TypeScript errors ignored during build

### Tailwind Config
- Custom color palette (teal/dark cyan)
- Custom font families
- Extended animations

## Business Information

- **Name**: Hauz Khas Design & Build
- **Location**: Noida Sector 18, Delhi NCR
- **Experience**: 15 years
- **Projects Completed**: 115+
- **Total Area**: 124,744 sq.ft
- **Team**: 12 professionals (8 licensed architects)
- **Council of Architecture**: CA/77006/2007

### Services
- Urban Planning
- Sustainable Architecture
- Residential Design
- Heritage Conservation

### Professional Memberships
- IIA (Indian Institute of Architects) - Associate Member since 2010
- IIID (Institute of Indian Interior Designers) - Member since 2015
- IGBC (Indian Green Building Council) - Certified Professional since 2015

### Contact
- **Office**: +91-11-43398745
- **Mobile**: +91-9910395364
- **Email**: contact@hauzkhasdesigna@rediffmail.com

## Design Highlights

### Visual Identity
- Bold teal/dark cyan color scheme
- Expressive serif headings (Lora)
- Clean sans-serif body text (Noto Sans)
- High contrast, accessible design (WCAG AA compliant)

### Interactions
- Canvas Reveal hover effect on hero
- Vortex particle animation on services
- Pulse Beams connection animation on contact
- Smooth scroll animations
- Responsive navigation

### Accessibility
- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliance
- Reduced motion support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private - All rights reserved by Hauz Khas Design & Build

## Credits

- Design System: Custom implementation
- UI Components: Inspired by modern design patterns
- Images: Unsplash stock photography
- Icons: Lucide React
