# Elite Planning Studio - Next.js Website

A modern, production-ready Next.js 14 website for Elite Planning Studio, an architecture firm based in Connaught Place, Delhi NCR.

## Design Philosophy

This website follows a bold, art-driven design approach with:

- **Color Scheme**: Blush Pink / Dusty Rose theme
  - Primary: #e8b4bc (blush pink)
  - Dusty: #c9a0a6 (dusty rose)
  - Dark: #1a1a1a (dark background)

- **Typography**:
  - Headings: "Crimson Pro" (serif, elegant, editorial)
  - Body: "Assistant" (sans-serif, clean, accessible)

- **UI Components**:
  - Background Boxes (hero section - animated grid)
  - Background Paths (about page - flowing paths)
  - Animated Tooltip (team section - interactive avatars)

## Features

- Modern Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- Responsive design (mobile-first)
- Static site generation (SSG) ready
- SEO optimized
- Accessible (WCAG AA compliant)

## Business Information

- **Name**: Elite Planning Studio
- **Location**: Connaught Place, Delhi NCR
- **Experience**: 21+ years
- **Projects**: 68+ completed (336,290 sq.ft)
- **Team**: 14 professionals
- **Awards**: 4 industry awards

### Services
1. Commercial Spaces
2. Sustainable Architecture
3. Hospitality Design

### Contact
- **Phone**: +91-11-70963800, +91-9993084906
- **Email**: contact@eliteplanningst@hotmail.com
- **Registration**: CA/81195/2010
- **Affiliations**: IIA (since 2016), IGBC (since 2021)

## Project Structure

```
website/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page with team and credentials
│   ├── contact/
│   │   └── page.tsx          # Contact form and information
│   ├── portfolio/
│   │   └── page.tsx          # Project gallery with filters
│   ├── services/
│   │   └── page.tsx          # Detailed service offerings
│   ├── globals.css           # Global styles and CSS variables
│   ├── layout.tsx            # Root layout with fonts
│   └── page.tsx              # Homepage with hero section
├── components/
│   ├── ui/
│   │   ├── animated-tooltip.tsx    # Interactive team avatars
│   │   ├── background-boxes.tsx    # Animated grid background
│   │   ├── background-paths.tsx    # Flowing paths animation
│   │   └── button.tsx              # Reusable button component
│   ├── footer.tsx            # Site footer
│   └── navbar.tsx            # Navigation bar
├── lib/
│   └── utils.ts              # Utility functions (cn)
├── public/                   # Static assets
├── next.config.js            # Next.js configuration
├── package.json              # Dependencies
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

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

### Building for Production

```bash
npm run build
```

This generates a static export in the `out/` directory.

## Pages

### Home (`/`)
- Hero section with Background Boxes animation
- Statistics showcase
- Services overview
- Featured projects gallery
- Why choose us section
- Testimonials
- Call-to-action

### About (`/about`)
- Hero with Background Paths animation
- Company story and philosophy
- Mission & Vision
- Milestones timeline
- Awards & Recognition
- Team section with Animated Tooltips
- Credentials & Affiliations

### Services (`/services`)
- Comprehensive service descriptions
- Detailed deliverables
- Process breakdown
- Approach philosophy
- Project statistics
- Call-to-action

### Portfolio (`/portfolio`)
- Filterable project gallery
- 12 featured projects
- Category filters (All, Commercial, Sustainable, Hospitality, Residential)
- Project details with location and area
- Statistics dashboard

### Contact (`/contact`)
- Contact form with validation
- Office information
- Business hours
- Social media links
- FAQ section
- Map placeholder
- Direct phone CTA

## Technologies Used

- **Framework**: Next.js 14.2.5
- **Language**: TypeScript 5.5.4
- **Styling**: Tailwind CSS 3.4.7
- **Animations**: Framer Motion 11.3.19
- **Icons**: Lucide React 0.417.0
- **UI Components**: Radix UI, Class Variance Authority
- **Utilities**: clsx, tailwind-merge

## Design Principles

1. **Bold & Intentional**: Every design choice serves the brand narrative
2. **Human-Centric**: Focused on user experience and accessibility
3. **Distinctive**: Unique visual identity with blush pink color scheme
4. **Clean Execution**: Sophisticated layouts without clutter
5. **Accessible**: WCAG AA compliant with proper contrast ratios
6. **Performant**: Optimized animations and images

## Customization

### Colors
Edit `tailwind.config.ts` to modify the color scheme:
```typescript
colors: {
  primary: {
    DEFAULT: "#e8b4bc",  // Blush pink
    dusty: "#c9a0a6",    // Dusty rose
  }
}
```

### Fonts
Fonts are configured in `app/layout.tsx`:
- Crimson Pro (headings)
- Assistant (body text)

### Content
All content is embedded in the page components. Update text directly in:
- `app/page.tsx` (homepage)
- `app/about/page.tsx` (about)
- `app/services/page.tsx` (services)
- `app/portfolio/page.tsx` (portfolio)
- `app/contact/page.tsx` (contact)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private project for Elite Planning Studio.

## Notes

- Form submission requires backend integration (currently shows success message only)
- Map section requires Google Maps API integration
- All project images use Unsplash placeholders
- Social media links are placeholders and need to be updated with actual URLs
