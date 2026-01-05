# Green Park Architects - Next.js Website Project Summary

## Project Overview

A modern, production-ready website for **Green Park Architects** built with Next.js 14, TypeScript, Tailwind CSS, and advanced UI components. The website showcases 25+ years of architectural excellence with a focus on neo-classical design and human-centric user experiences.

---

## Design Philosophy

Following the UI aesthetics guidelines from the system message, this website features:

- **Bold, intentional design** with artistic direction
- **Distinctive visual identity** with coral/peach color scheme
- **Typography that tells a story** using Raleway and Nunito fonts
- **Purposeful motion** with Framer Motion animations
- **Depth through layering** with advanced UI components

---

## Color Scheme: Coral & Peach

```css
Primary: #ff7f50 (coral)
Secondary: #ffcba4 (peach)
Dark: #2d1f1a
```

The warm coral and peach palette creates a welcoming, sophisticated aesthetic that stands out from typical architectural websites while maintaining professional credibility.

---

## Typography

- **Headings**: Raleway (expressive, modern geometric sans-serif)
- **Body**: Nunito (friendly, readable rounded sans-serif)

Both fonts were chosen to avoid overused options (Inter, Arial, Roboto, Space Grotesk) while providing excellent readability and character.

---

## Special UI Components

### 1. Canvas Reveal Effect (Hero Section - Home Page)
- **Technology**: Three.js via React Three Fiber
- **Purpose**: Creates an interactive dotted pattern that reveals on hover
- **Colors**: Custom coral (#ff7f50) and peach (#ffcba4) scheme
- **Effect**: Animated particles that respond to user interaction
- **Location**: Homepage hero section

### 2. Animated Grid Pattern (Portfolio Page)
- **Technology**: Framer Motion + SVG
- **Purpose**: Dynamic animated grid background with pulsing squares
- **Effect**: Squares randomly appear and disappear across the grid
- **Location**: Portfolio page hero section

### 3. Pulse Beams (Contact Page)
- **Technology**: Framer Motion + SVG gradients
- **Purpose**: Animated connection paths suggesting communication
- **Colors**: Coral gradient with animated beams
- **Effect**: Pulsing gradient animations along SVG paths
- **Location**: Contact page hero section

---

## Site Structure

### Pages

1. **Home Page** (`/`)
   - Canvas Reveal hero with hover interaction
   - Services overview with icon cards
   - Statistics counter animation
   - Featured projects grid
   - Why choose us section
   - CTA section

2. **About Page** (`/about`)
   - Company story with image
   - Core values with icon cards
   - Design philosophy section
   - Achievements statistics
   - Team section

3. **Services Page** (`/services`)
   - Detailed service descriptions with images
   - Healthcare Architecture
   - Urban Planning
   - Hospitality Design
   - Residential Design
   - Design process timeline
   - Benefits section

4. **Portfolio Page** (`/portfolio`)
   - Animated grid pattern hero
   - Category filter (All, Healthcare, Residential, Hospitality, Urban, Commercial)
   - 12 sample projects with images
   - Project cards with hover effects
   - Award badges for notable projects

5. **Contact Page** (`/contact`)
   - Pulse beams hero effect
   - Contact information cards
   - Full contact form with validation
   - Google Maps integration
   - Social media links

---

## Technical Stack

### Core Technologies
- **Next.js 14**: Latest App Router architecture
- **TypeScript**: Full type safety
- **Tailwind CSS**: Utility-first styling with custom theme
- **Framer Motion**: Animation library
- **Three.js**: 3D graphics for Canvas Reveal
- **React Three Fiber**: React renderer for Three.js

### Configuration
- **Output**: Static export (`output: 'export'`)
- **Images**: Unoptimized for static hosting
- **ESLint**: Next.js recommended config
- **PostCSS**: With Autoprefixer

---

## Business Information

- **Company**: Green Park Architects
- **Location**: Janakpuri, Delhi NCR, India
- **Experience**: 25+ years
- **Signature Style**: Neo-Classical Architecture
- **Design Philosophy**: Human-centric design focused on user experience

### Specializations
1. Healthcare Architecture
2. Urban Planning
3. Hospitality Design
4. Residential Design

### Contact Details
- **Office**: +91-11-95522087
- **Mobile**: +91-8731355518
- **Email**: contact@greenparkarchit@rediffmail.com
- **Hours**: Mon-Fri 10:00 AM - 6:00 PM, Sat 10:00 AM - 2:00 PM

### Statistics
- 150+ Projects Completed
- 40+ Awards Won
- 25+ Years Experience
- 95% Client Satisfaction

---

## Key Features

### User Experience
- ✅ Smooth scroll behavior
- ✅ Responsive mobile-first design
- ✅ Fast loading with optimized assets
- ✅ Accessible navigation
- ✅ Clear call-to-action buttons
- ✅ Interactive hover effects

### Animations
- ✅ Page transitions
- ✅ Scroll-triggered reveals
- ✅ Counter animations
- ✅ Hover interactions
- ✅ Parallax effects
- ✅ Staggered element animations

### Design Elements
- ✅ Custom color palette
- ✅ Gradient backgrounds
- ✅ Shadow layers for depth
- ✅ Rounded corners (modern aesthetic)
- ✅ Icon integration (Lucide React)
- ✅ Professional photography placeholders

---

## Component Architecture

### Layout Components
- **Navbar**: Fixed navigation with scroll effect, mobile menu
- **Footer**: Four-column layout with contact info, links, social media

### UI Components (`/components/ui/`)
- `canvas-reveal-effect.tsx`: Three.js powered interactive dots
- `animated-grid-pattern.tsx`: SVG-based animated grid
- `pulse-beams.tsx`: Animated gradient beams

### Utility
- `lib/utils.ts`: Tailwind class merger (cn function)

---

## File Structure

```
green-park-architects/website/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── animated-grid-pattern.tsx
│   │   ├── canvas-reveal-effect.tsx
│   │   └── pulse-beams.tsx
│   ├── footer.tsx
│   └── navbar.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── (static assets)
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.ts
└── tsconfig.json
```

---

## Setup Instructions

### 1. Install Dependencies

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\green-park-architects\website"
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 to view the site.

### 3. Build for Production

```bash
npm run build
```

This creates a static export in the `out` directory.

---

## Deployment Options

The site is configured for static export and can be deployed to:

- **Vercel**: Zero-config deployment
- **Netlify**: Drag-and-drop the `out` folder
- **GitHub Pages**: Push the `out` folder
- **Any static host**: Upload the `out` folder

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

---

## Performance Optimizations

1. **Static Generation**: All pages pre-rendered at build time
2. **Image Optimization**: Using external CDN (Unsplash)
3. **Code Splitting**: Automatic with Next.js
4. **Tree Shaking**: Unused code removed
5. **Minification**: Production builds minified
6. **Font Loading**: Google Fonts optimized loading

---

## Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance (WCAG AA)
- Alt text for images
- Focus indicators

---

## Future Enhancements

Potential additions for future versions:

1. **CMS Integration**: Strapi, Sanity, or ContentLayer for content management
2. **Blog Section**: Project case studies and architectural insights
3. **Project Filtering**: Advanced search and filter options
4. **Team Pages**: Individual architect profiles
5. **Client Portal**: Project tracking for clients
6. **Virtual Tours**: 3D walkthroughs of completed projects
7. **Multi-language**: Hindi and English versions
8. **Dark Mode**: Alternative color scheme

---

## Credits

### Design System
- Follows UI aesthetics guidelines emphasizing bold, intentional design
- Avoids generic "startup aesthetic"
- Custom color palette (not purple/indigo gradients)
- Expressive typography (not Inter/Roboto)

### Technologies
- Next.js by Vercel
- Tailwind CSS
- Framer Motion
- Three.js
- Lucide Icons
- Google Fonts (Raleway, Nunito)

### Images
- Stock photography from Unsplash
- Placeholder images for demonstration

---

## Support

For questions or support regarding this website:

**Green Park Architects**
- Email: contact@greenparkarchit@rediffmail.com
- Phone: +91-8731355518
- Location: Janakpuri, Delhi NCR

---

## License

© 2025 Green Park Architects. All rights reserved.

---

**Project Completed**: January 2025
**Version**: 1.0.0
**Status**: Production Ready
