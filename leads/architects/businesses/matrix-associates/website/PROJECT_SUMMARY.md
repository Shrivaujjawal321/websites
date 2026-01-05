# Matrix Associates - Next.js 14 Website

## Project Overview

This is a modern, production-ready Next.js 14 website for Matrix Associates, an architectural firm with 23 years of experience based in Greater Kailash, Delhi NCR. The website showcases their portfolio, services, and expertise in creating exceptional architectural spaces.

## Design Philosophy

The website follows an intentional, art-driven UI design approach with:
- **Bold color scheme**: Indigo/Deep Purple (#4b0082 primary, #6a5acd slate blue, #f5f0fa light)
- **Distinctive typography**: Oswald for headings, Questrial for body text
- **Premium UI components**: Vortex effect, Canvas Reveal, and Animated Grid Pattern
- **High contrast accessibility**: WCAG AA compliant color combinations
- **Purposeful animations**: Framer Motion for smooth, meaningful interactions

## Tech Stack

### Core
- **Next.js 14** - App Router with TypeScript
- **React 18** - Latest features and optimizations
- **TypeScript** - Type-safe development

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Custom Design System** - Indigo/purple color palette
- **Google Fonts** - Oswald & Questrial

### UI Components
- **Framer Motion** - Advanced animations
- **Three.js / React Three Fiber** - 3D canvas effects
- **Simplex Noise** - Particle system for Vortex
- **Lucide React** - Modern icon system

## Project Structure

```
matrix-associates/website/
├── app/
│   ├── layout.tsx          # Root layout with Navbar & Footer
│   ├── page.tsx            # Home page with Vortex hero
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services with Canvas Reveal
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio with Animated Grid
│   └── contact/
│       └── page.tsx        # Contact form
├── components/
│   ├── navbar.tsx          # Responsive navigation
│   ├── footer.tsx          # Footer with contact info
│   └── ui/
│       ├── vortex.tsx      # Vortex particle effect
│       ├── canvas-reveal-effect.tsx
│       └── animated-grid-pattern.tsx
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── next.config.js          # Next.js config (output: 'export')
├── tailwind.config.ts      # Tailwind with custom colors
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Key Features

### 1. Home Page
- **Vortex Hero**: Immersive particle effect background with call-to-action
- **Stats Section**: Key metrics (65+ projects, 23 years, 6 team members)
- **Services Preview**: Quick overview of main services
- **About Preview**: Company introduction
- **CTA Section**: Strong conversion focus

### 2. About Page
- **Company Story**: 23 years of architectural excellence
- **Core Values**: Excellence, Collaboration, Innovation, Sustainability
- **Credentials**: Project count, team size, experience
- **Visual Design**: Gradient backgrounds with grid patterns

### 3. Services Page
- **Canvas Reveal Cards**: Interactive hover effects for each service
- **4 Main Services**:
  - Interior Architecture
  - Hospitality Design
  - Heritage Conservation
  - Residential Design
- **Detailed Descriptions**: Features and deliverables
- **Alternating Layouts**: Visual hierarchy for better engagement

### 4. Portfolio Page
- **Animated Grid Hero**: Dynamic background pattern
- **8 Featured Projects**: With categories, locations, and years
- **Project Stats**: 65+ total, 40+ residential, 15+ commercial, 10+ hospitality
- **Category Overview**: Residential, Commercial, Hospitality, Heritage

### 5. Contact Page
- **Comprehensive Form**: Name, email, phone, project type, message
- **Contact Information**:
  - Address: Greater Kailash, Delhi NCR
  - Phone: +91-11-40841124, +91-8746397798
  - Email: contact@matrixassociate@rediffmail.com
  - Hours: Mon-Fri 10AM-6PM, Sat 10AM-2PM
- **Map Placeholder**: Ready for integration
- **Multiple CTAs**: Call, email, form submission

## Business Information

- **Company Name**: Matrix Associates
- **Location**: Greater Kailash, Delhi NCR, India
- **Experience**: 23 years
- **Projects Completed**: 65+
- **Team Size**: 6 professionals
- **Specializations**:
  - Interior Architecture
  - Hospitality Design
  - Heritage Conservation
  - Residential Design

## Installation & Development

### Prerequisites
- Node.js 18+ and npm

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
Visit http://localhost:3000

### Build for Production
```bash
npm run build
```
This creates a static export in the `out/` directory.

### Start Production Server
```bash
npm start
```

## Design Specifications

### Color Palette
- **Primary**: #4b0082 (Indigo)
- **Secondary**: #6a5acd (Slate Blue)
- **Light**: #f5f0fa
- **Background**: Indigo-50 to Indigo-950 scale
- **Text**: Indigo-950, Indigo-800, Indigo-700

### Typography
- **Headings**: Oswald (400, 500, 600, 700)
- **Body**: Questrial (400)
- **Scale**: Responsive from text-lg to text-7xl

### Spacing
- **Container**: Max-width with responsive padding
- **Sections**: py-20 (80px vertical padding)
- **Grid Gaps**: 6-12 units for consistent spacing

### Breakpoints
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px

## Component Details

### Vortex Component
- Particle count: 500-700
- Base hue: 270 (purple)
- Range Y: 800
- Background: Indigo-950
- Used on: Home page hero

### Canvas Reveal Effect
- Animation speed: 3
- Dot size: 2
- Custom colors per service
- Opacity levels: 0.3 to 1.0
- Used on: Services page

### Animated Grid Pattern
- Number of squares: 20-40
- Max opacity: 0.2-0.3
- Duration: 3-4 seconds
- Repeat delay: 0.5-1 second
- Used on: Portfolio page hero and project cards

## Accessibility

- WCAG AA compliant color contrast
- Semantic HTML structure
- Keyboard navigation support
- Focus states on interactive elements
- Alt text ready for images
- Responsive for all screen sizes

## Performance Optimizations

- Static site generation (SSG)
- Image optimization ready
- Code splitting via Next.js
- Minimal external dependencies
- Lazy loading for components
- CSS optimized by Tailwind

## Future Enhancements

1. **Image Assets**: Add actual project photos and company images
2. **Blog Section**: Share architectural insights and project stories
3. **Case Studies**: Detailed project breakdowns
4. **Client Testimonials**: Video or text testimonials
5. **Map Integration**: Embed Google Maps or similar
6. **Form Backend**: Connect contact form to email service
7. **Analytics**: Add Google Analytics or similar
8. **CMS Integration**: Consider Sanity or Contentful for content management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Proprietary - Matrix Associates © 2025

## Contact

For technical support or questions about this website:
- Phone: +91-11-40841124
- Email: contact@matrixassociate@rediffmail.com

---

**Built with modern web technologies and attention to detail, reflecting the same excellence Matrix Associates brings to architectural design.**
