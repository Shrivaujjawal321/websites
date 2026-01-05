# Saket Design Associates - Modern Architecture Website

A stunning, modern Next.js 14 website for Saket Design Associates, featuring innovative UI components and a unique Gamboge color theme.

## Features

### Design System
- **Color Scheme**: Gamboge (rich mustard-yellow orange)
  - Primary: #E49B0F
  - Dark: #A87009
  - Light: #F4C14E
- **Typography**:
  - Headings: Abril Fatface (serif)
  - Body: Maven Pro (sans-serif)

### Unique UI Components
1. **Background Boxes** - Animated interactive grid background on the homepage hero
2. **Animated Tooltip** - Smooth, spring-animated tooltips for team member showcase
3. **Background Paths** - Flowing SVG path animations on the contact page

### Pages
- **Home** (`/`) - Hero with Background Boxes, services showcase, stats, testimonials
- **About** (`/about`) - Company story, team with Animated Tooltips, values, vision & mission
- **Services** (`/services`) - Detailed service offerings with process workflow
- **Portfolio** (`/portfolio`) - Filterable project gallery with categories
- **Contact** (`/contact`) - Contact form with Background Paths animation, FAQ section

### Technical Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Custom components + shadcn/ui inspired

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn or pnpm

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Run development server:**
```bash
npm run dev
```

3. **Open browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build static export
npm run build

# The static files will be in the 'out' directory
```

## Project Structure

```
saket-design-associates/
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
│   │   ├── animated-tooltip.tsx
│   │   ├── background-boxes.tsx
│   │   ├── background-paths.tsx
│   │   └── button.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
│   ├── images/
│   └── assets/
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Customization

### Colors
Edit `tailwind.config.ts` to modify the Gamboge color scheme:
```typescript
colors: {
  primary: {
    DEFAULT: "#E49B0F",
    dark: "#A87009",
    light: "#F4C14E",
  },
}
```

### Fonts
Modify fonts in `app/layout.tsx`:
```typescript
const abrilFatface = Abril_Fatface({ ... });
const mavenPro = Maven_Pro({ ... });
```

### Content
- Business information: Update in individual page components
- Contact details: Edit in `components/Footer.tsx` and `app/contact/page.tsx`
- Services: Modify arrays in `app/services/page.tsx`
- Projects: Update project data in `app/portfolio/page.tsx`

## Business Information

- **Company**: Saket Design Associates
- **Location**: Mayur Vihar, Delhi NCR
- **Phone**: +91-11-71049614
- **Email**: info@saketdesignasso.com
- **Experience**: 23 years
- **Specializations**: Residential Design, Urban Planning, Commercial Spaces

## Performance Optimizations

- Static export for optimal performance
- Image optimization disabled for compatibility
- Font optimization with `display: swap`
- Component-level code splitting
- CSS purging via Tailwind

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Saket Design Associates. All rights reserved.

## Development Notes

### Next.js Configuration
- Static export enabled (`output: 'export'`)
- Image optimization disabled for static hosting
- Trailing slash enabled for better compatibility

### Animation Performance
- Uses Framer Motion for smooth, hardware-accelerated animations
- Respects user's motion preferences
- Optimized for 60fps performance

### Accessibility
- WCAG AA compliant color contrasts
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly

## Deployment

### Static Hosting
After building, deploy the `out` directory to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Firebase Hosting

### Vercel Deployment
```bash
vercel --prod
```

## Support

For issues or questions, contact the development team or open an issue in the repository.
