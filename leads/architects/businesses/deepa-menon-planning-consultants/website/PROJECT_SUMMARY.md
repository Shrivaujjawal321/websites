# Deepa Menon Planning Consultants - Next.js Website

## Project Overview

A modern, production-ready Next.js 14 website for Deepa Menon Planning Consultants, an architectural firm with 20+ years of experience in Punjabi Bagh, Delhi NCR. The website showcases their expertise in Healthcare Architecture and Sustainable Architecture with a sophisticated champagne gold and cream color scheme.

## Design Philosophy

Following the UI aesthetics principles provided:
- **Bold & Intentional**: Distinctive visual identity with champagne gold (#c9a959) as primary color
- **Expressive Typography**: Cormorant Garamond for headings (editorial elegance), Nunito Sans for body text
- **Purposeful Motion**: Framer Motion animations that enhance storytelling without distraction
- **Sophisticated Backgrounds**: Layered components with depth and atmosphere
- **Accessible Design**: WCAG AA compliant color contrasts and semantic HTML

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom color palette
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Output**: Static export (output: 'export')

## Color Scheme

```
Primary: Champagne Gold (#c9a959)
  - Light: #d4b66d
  - Dark: #b89745

Secondary: Cream (#f5f0e6)
  - Light: #faf7ef
  - Dark: #ebe3d1

Accent: Dark (#2a2520)
  - Light: #3d352e
  - Darker: #1a1714
```

## Typography

- **Headings**: Cormorant Garamond (serif) - 300, 400, 500, 600, 700 weights
- **Body**: Nunito Sans (sans-serif) - 300, 400, 600, 700 weights
- Both loaded via Google Fonts with display: swap for performance

## Custom UI Components

### 1. Background Boxes (Hero Section)
- **Location**: `/components/ui/background-boxes.tsx`
- **Usage**: Homepage hero section
- **Features**: Interactive grid of boxes that change color on hover
- **Customization**: Adapted with gold/cream color palette

### 2. Pulse Beams (Services Section)
- **Location**: `/components/ui/pulse-beams.tsx`
- **Usage**: Services page hero
- **Features**: Animated SVG beams with pulsing gradients
- **Customization**: Gold gradient colors, connection points between beams

### 3. Interactive Icon Cloud (Services Showcase)
- **Location**: `/components/ui/icon-cloud.tsx`
- **Usage**: Services page expertise display
- **Features**: 3D-positioned icons with rotation animation
- **Customization**: Responsive sizing, hover effects

## Page Structure

### Homepage (`/`)
- Hero with Background Boxes component
- Why Choose Us section (statistics and differentiators)
- Services overview
- Client testimonial
- Call-to-action

### About (`/about`)
- Hero section with gradient background
- Company story and history
- Design philosophy with principles
- Mission and vision statements
- Timeline of milestones
- Credentials, affiliations, and awards

### Services (`/services`)
- Hero with Pulse Beams component
- Services overview with Icon Cloud
- Detailed service descriptions:
  - Healthcare Architecture
  - Sustainable Architecture
- Process and approach
- Project statistics

### Portfolio (`/portfolio`)
- Project grid with category filtering
- 8 sample projects with images from Unsplash
- Project cards with hover effects
- Impact statistics
- Call-to-action

### Contact (`/contact`)
- Contact information with icons
- Interactive contact form with validation
- FAQ section
- Direct call-to-action

## Business Information

- **Company**: Deepa Menon Planning Consultants
- **Location**: Punjabi Bagh, Delhi NCR, India
- **Experience**: 20+ years
- **Projects Completed**: 61+
- **Total Built Area**: 87,426 sq.ft
- **Team Size**: 12 professionals (7 licensed architects)
- **Specializations**: Healthcare Architecture, Sustainable Architecture
- **COA Registration**: CA/96986/2018
- **Memberships**: IIID (since 2019), IGBC (since 2021)
- **Awards**: World Architecture Festival Award Nominee (2018)

## Contact Details

- **Phone**: +91-11-69739506
- **Mobile**: +91-9857607736
- **Email**: contact@deepamenonplann@gmail.com
- **Projects Email**: projects@deepamenonplanningconsultants.com
- **Business Hours**:
  - Monday-Friday: 10:00 AM - 6:00 PM
  - Saturday: 10:00 AM - 2:00 PM
  - Sunday: Closed

## Project Statistics

- **Residential Projects**: 24
- **Commercial Projects**: 18
- **Institutional Projects**: 12
- **Total Area Covered**: 87,426 sq.ft

## Key Features

### Design Features
- Fully responsive design (mobile-first approach)
- Smooth page transitions and animations
- Interactive UI components with hover effects
- Accessible navigation with mobile menu
- Consistent brand identity throughout

### Technical Features
- TypeScript for type safety
- Static site generation for optimal performance
- SEO-optimized metadata on all pages
- Semantic HTML structure
- CSS custom properties for theming
- Optimized font loading
- Image optimization ready (Unsplash placeholders)

### User Experience
- Clear navigation hierarchy
- Intuitive contact form with validation
- Portfolio filtering by category
- FAQ section for common questions
- Multiple CTAs throughout the site
- Social media integration in footer

## Component Architecture

```
website/
├── app/                    # Next.js App Router
│   ├── about/
│   │   └── page.tsx       # About page
│   ├── services/
│   │   └── page.tsx       # Services page with Pulse Beams & Icon Cloud
│   ├── portfolio/
│   │   └── page.tsx       # Portfolio page with filtering
│   ├── contact/
│   │   └── page.tsx       # Contact page with form
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Homepage with Background Boxes
│   └── globals.css        # Global styles
├── components/
│   ├── ui/
│   │   ├── background-boxes.tsx
│   │   ├── pulse-beams.tsx
│   │   └── icon-cloud.tsx
│   ├── navbar.tsx         # Navigation component
│   └── footer.tsx         # Footer component
├── lib/
│   └── utils.ts           # Utility functions (cn)
├── public/                # Static assets
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies
```

## Installation & Setup

```bash
# Navigate to the website directory
cd website

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# The static site will be exported to the 'out' folder
```

## Dependencies

### Production
- next: ^14.2.5
- react: ^18.3.1
- react-dom: ^18.3.1
- framer-motion: ^11.3.8
- lucide-react: ^0.408.0
- clsx: ^2.1.1
- tailwind-merge: ^2.4.0

### Development
- typescript: ^5.5.3
- @types/node: ^20.14.11
- @types/react: ^18.3.3
- @types/react-dom: ^18.3.0
- tailwindcss: ^3.4.6
- postcss: ^8.4.39
- eslint: ^8.57.0
- eslint-config-next: 14.2.5

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Static site generation for fast loading
- Font optimization with display: swap
- Component-level code splitting
- Optimized animations with Framer Motion
- Lazy loading where applicable
- Minimal JavaScript bundle size

## Accessibility Features

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- High contrast color ratios (WCAG AA)
- Focus indicators on interactive elements
- Screen reader friendly structure

## Future Enhancements

- Add actual project images (replace Unsplash placeholders)
- Implement backend for contact form submissions
- Add blog/news section
- Integrate with CMS for easy content updates
- Add Google Maps integration for office location
- Implement testimonials carousel
- Add case studies for featured projects
- Integration with analytics (Google Analytics)

## Deployment

The site is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply run `npm run build` and deploy the contents of the `out` folder.

## Notes

- All images use Unsplash placeholder URLs - replace with actual project images
- Contact form currently shows success message but doesn't submit data - integrate with backend service (e.g., Formspree, EmailJS)
- Email addresses in footer may need correction (contact@deepamenonplann@gmail.com has duplicate @)
- Consider adding a loading state for better UX
- May want to add a 404 page
- Consider adding Open Graph meta tags for social sharing

## Design Decisions

1. **Color Palette**: Champagne gold conveys luxury and sophistication, appropriate for an architecture firm
2. **Typography Pairing**: Cormorant Garamond (editorial serif) with Nunito Sans (clean humanist sans) creates elegant hierarchy
3. **Component Usage**:
   - Background Boxes for hero creates immediate visual impact
   - Pulse Beams on services page represents connectivity and flow
   - Icon Cloud visualizes diverse expertise areas
4. **Layout**: Generous white space and clear sections improve readability
5. **Navigation**: Fixed navbar ensures easy access to all pages
6. **CTAs**: Multiple strategic CTAs guide users toward contact

## Credits

- UI Components inspired by modern design patterns
- Framer Motion for animations
- Lucide React for icons
- Unsplash for placeholder images
- Google Fonts for typography
