# Green Park Architect & Associates - Next.js Website

## Project Overview

A modern, production-ready Next.js 14 website for Green Park Architect & Associates, a premier architectural firm based in Pitampura, Delhi NCR with 17 years of experience.

## Design Specifications

### Color Scheme
- **Primary (Pine Green)**: #01796f
- **Forest Green**: #228b22
- **Light Background**: #f0f7f5
- **White**: #ffffff

### Typography
- **Headings**: Montserrat (Google Fonts)
- **Body**: Source Sans Pro (Google Fonts)

### Design Philosophy
Following art-driven UI principles with:
- Bold, intentional design choices
- Human-centric approach
- No generic templates or formulaic patterns
- Strong visual identity specific to architectural industry

## Tech Stack

### Core Technologies
- **Framework**: Next.js 14.2.3
- **Language**: TypeScript 5.4.5
- **Styling**: Tailwind CSS 3.4.4
- **Animations**: Framer Motion 11.2.10
- **Build**: Static export (output: 'export')

### Key Dependencies
- `simplex-noise`: For Vortex particle effects
- `@radix-ui/react-slot`: Component composition
- `class-variance-authority`: Button variants
- `lucide-react`: Icons
- `clsx` + `tailwind-merge`: Utility class handling

## Project Structure

```
website/
├── app/                        # Next.js App Router
│   ├── layout.tsx             # Root layout with Navbar/Footer
│   ├── page.tsx               # Home page (Vortex hero)
│   ├── globals.css            # Global styles
│   ├── about/
│   │   └── page.tsx          # About page (Background Paths)
│   ├── services/
│   │   └── page.tsx          # Services page
│   ├── portfolio/
│   │   └── page.tsx          # Portfolio page
│   └── contact/
│       └── page.tsx          # Contact page
├── components/
│   ├── navbar.tsx            # Navigation component
│   ├── footer.tsx            # Footer component
│   └── ui/                   # UI Components
│       ├── vortex.tsx        # Animated particle background
│       ├── background-paths.tsx  # Animated SVG paths
│       ├── animated-tooltip.tsx  # Team member tooltips
│       └── button.tsx        # Shadcn-style button
├── lib/
│   └── utils.ts              # cn() utility function
├── public/                    # Static assets
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── tailwind.config.ts        # Tailwind config
├── next.config.js            # Next.js config
├── postcss.config.js         # PostCSS config
└── .eslintrc.json           # ESLint config
```

## Featured Components

### 1. Vortex Component (Hero)
- Canvas-based particle animation
- Simplex noise for organic movement
- Customizable hue, particle count, and speed
- Used on homepage hero section

**Props:**
- `backgroundColor`: Background color
- `baseHue`: Base hue value (172 for pine green)
- `particleCount`: Number of particles
- `rangeY`: Vertical range for particles

### 2. Background Paths Component (About)
- Animated SVG path elements
- Letter-by-letter text animation
- Multiple floating paths with stagger effect
- Used on about page hero

**Props:**
- `title`: Animated title text
- `children`: Optional content below title

### 3. Animated Tooltip Component (Team)
- Hover-triggered tooltips
- Spring physics animations
- Rotation and translation effects
- Used for team member profiles

**Props:**
- `items`: Array of team members with name, designation, image

### 4. Button Component
- Shadcn-style variants
- CVA-based styling
- Multiple sizes and variants
- Radix UI Slot support

## Page Descriptions

### Home Page (`/`)
- **Hero**: Vortex animation with firm name and tagline
- **Stats**: 17+ years, 148+ projects, 5 awards, 8 team members
- **Services**: 4 service cards with icons
- **Why Choose Us**: Features with Animated Tooltip team display
- **Testimonial**: Client quote
- **CTA**: Contact call-to-action

### About Page (`/about`)
- **Hero**: Background Paths animation with "Our Story"
- **Story**: Company history and evolution
- **Philosophy**: 5 design principles
- **Mission & Vision**: Side-by-side cards
- **Milestones**: Timeline of achievements
- **Credentials**: CoA registration, professional memberships
- **Awards**: 3 industry awards with years

### Services Page (`/services`)
- **Hero**: Gradient background with title
- **Overview**: Brief introduction
- **Services**: 4 detailed service sections with:
  - Icon and description
  - Deliverables list
  - 5-step process
  - Ideal client description
- **Approach**: 4 methodology cards
- **Statistics**: Project breakdown
- **CTA**: Free consultation offer

### Portfolio Page (`/portfolio`)
- **Hero**: Gradient background
- **Stats**: Project count breakdown
- **Projects Grid**: 8 project cards with:
  - High-quality images
  - Category and location
  - Hover effects
- **Featured Work**: 2 large showcase items
- **CTA**: Start project invitation

### Contact Page (`/contact`)
- **Hero**: Gradient background
- **Contact Cards**: 4 info cards (address, phone, email, hours)
- **Form**: Comprehensive contact form with:
  - Name, email, phone (required)
  - Project type, location, budget
  - Message textarea
- **Map**: Placeholder for Google Maps
- **Social**: LinkedIn, Instagram, Facebook links
- **FAQ**: 5 common questions with answers

## Business Information

### Firm Details
- **Name**: Green Park Architect & Associates
- **Location**: Pitampura, Delhi NCR
- **Experience**: 17 years (established 2007)
- **Team**: 8 professionals
- **Projects**: 148+ completed
- **Total Area**: 165,004 sq.ft

### Specializations
1. Heritage Conservation
2. Residential Design
3. Healthcare Architecture
4. Educational Spaces

### Contact Information
- **Office**: +91-11-22799675
- **Mobile**: +91-7020419347
- **Email**: info@greenparkarchit.com
- **Projects Email**: projects@greenparkarchitectassociates.com

### Credentials
- **CoA Registration**: CA/92380/2010
- **IGBC**: Certified Professional Member (since 2017)
- **IIID**: Member (since 2019)

### Awards
- GRIHA Exemplary Performance Award (2024)
- IIA Award for Excellence in Architecture (2024)
- Trends Excellence Award for Architecture (2023)

## Setup Instructions

### 1. Install Dependencies
```bash
cd website
npm install
```

### 2. Development Server
```bash
npm run dev
```
Visit http://localhost:3000

### 3. Build for Production
```bash
npm run build
```
Generates static files in `/out` directory

### 4. Preview Production Build
```bash
npm run start
```

## Configuration Details

### Next.js Config
- Static export enabled (`output: 'export'`)
- Image optimization disabled for static export
- Trailing slashes enabled

### Tailwind Config
- Custom colors for primary, forest, and light backgrounds
- Montserrat and Source Sans Pro font families
- Extended color palette for shadcn components
- Custom CSS variables for theming

### TypeScript Config
- Strict mode enabled
- Path aliases configured (`@/*`)
- ES2017 target
- Next.js plugin included

## Performance Optimizations

1. **Static Export**: Pre-rendered at build time
2. **Image Optimization**: Unoptimized for static hosting
3. **Font Loading**: Google Fonts with display swap
4. **Code Splitting**: Automatic with Next.js App Router
5. **CSS**: Tailwind with purge for minimal bundle size

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2017+ JavaScript features
- CSS Grid and Flexbox
- CSS Custom Properties

## Deployment

### Static Hosting
After running `npm run build`, deploy the `/out` folder to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting provider

### Environment Variables
No environment variables required for basic functionality.

## Accessibility Features

1. Semantic HTML structure
2. ARIA labels on interactive elements
3. Keyboard navigation support
4. Color contrast meets WCAG AA standards
5. Focus visible states
6. Screen reader friendly

## Future Enhancements

Potential additions (not implemented):
- CMS integration for project management
- Blog section for architectural insights
- Client portal for project tracking
- Advanced filtering for portfolio
- Multi-language support
- Dark mode toggle

## File Size Estimates

- **Total Project**: ~2-3 MB (excluding node_modules)
- **Built Output**: ~5-10 MB
- **Initial Page Load**: ~200-300 KB

## Known Limitations

1. No backend integration (form submissions are client-side only)
2. No CMS (content is hardcoded)
3. Images use Unsplash placeholders
4. Map is a placeholder (needs Google Maps API integration)
5. No analytics integration

## Credits

- **Design System**: Custom with shadcn/ui inspiration
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts
- **Images**: Unsplash (placeholders)

## License

Copyright 2024 Green Park Architect & Associates. All rights reserved.

---

**Created**: November 2024
**Framework**: Next.js 14
**Status**: Production Ready
