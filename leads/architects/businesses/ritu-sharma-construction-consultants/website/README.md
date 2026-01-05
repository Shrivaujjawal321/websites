# Ritu Sharma Construction Consultants - Website

A modern, high-performance Next.js 14 website for Ritu Sharma Construction Consultants, featuring unique UI components and a fresh Zomp color scheme.

## Features

### Design & UI
- **Color Scheme**: Zomp (fresh blue-green) - #39A78E primary with complementary shades
- **Typography**:
  - Headings: Crimson Pro (elegant serif)
  - Body: Red Hat Display (modern sans-serif)
- **Unique UI Components**:
  - **Background Boxes**: Interactive grid with hover effects on About and Services pages
  - **Vortex**: Particle animation system on hero section
  - **Animated Grid**: Dynamic grid pattern with animated dots

### Technical Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom configuration
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build**: Static export (`output: 'export'`)

### Pages
1. **Home** (`/`)
   - Hero with Vortex particle effects
   - Stats section with Animated Grid background
   - Services overview
   - Why Choose Us with Background Boxes
   - Testimonials and CTA sections

2. **About** (`/about`)
   - Company story and philosophy
   - Design principles showcase
   - Mission & Vision
   - Milestones timeline
   - Credentials and awards

3. **Services** (`/services`)
   - Educational Spaces service details
   - Commercial Spaces service details
   - Our approach and process
   - Project statistics

4. **Portfolio** (`/portfolio`)
   - Filterable project gallery
   - 8 featured projects with details
   - Category filtering (All, Educational, Commercial)
   - Project stats

5. **Contact** (`/contact`)
   - Contact information
   - Interactive contact form
   - FAQ section with Background Boxes
   - Business hours and location

### Components
- **Navbar**: Responsive navigation with scroll effects
- **Footer**: Comprehensive footer with links and contact info
- **Background Boxes**: Interactive grid component (Zomp-themed)
- **Vortex**: Particle animation component
- **Animated Grid**: Dynamic grid pattern component

## Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Visit `http://localhost:3000` to view the website.

### Build for Production
```bash
npm run build
```

This generates a static export in the `/out` directory.

### Serve Production Build
```bash
npm start
```

## Project Structure
```
website/
├── app/
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles
│   ├── about/
│   │   └── page.tsx         # About page
│   ├── services/
│   │   └── page.tsx         # Services page
│   ├── portfolio/
│   │   └── page.tsx         # Portfolio page
│   └── contact/
│       └── page.tsx         # Contact page
├── components/
│   ├── Navbar.tsx           # Navigation component
│   ├── Footer.tsx           # Footer component
│   └── ui/
│       ├── background-boxes.tsx  # Background Boxes UI
│       ├── vortex.tsx            # Vortex particle effect
│       └── animated-grid.tsx     # Animated grid pattern
├── lib/
│   └── utils.ts             # Utility functions (cn)
├── public/                  # Static assets
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
```

## Customization

### Colors
The Zomp color palette is defined in `tailwind.config.ts`:
- Primary: `#39A78E`
- Dark: `#257560`
- Light accents: `#6CC4B0`

### Fonts
Fonts are loaded in `app/layout.tsx`:
- Crimson Pro (headings)
- Red Hat Display (body)

### Content
All content is embedded in the page components. To update:
- Business info: Edit respective page files in `app/`
- Contact details: Update in `components/Footer.tsx` and `app/contact/page.tsx`
- Projects: Modify the `projects` array in `app/portfolio/page.tsx`

## Performance Features
- Static site generation (SSG)
- Optimized fonts with `next/font`
- Image optimization (when using next/image)
- CSS-in-JS with Tailwind
- Code splitting
- Lazy loading animations

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Business Information
- **Firm**: Ritu Sharma Construction Consultants
- **Location**: Preet Vihar, Delhi NCR
- **Experience**: 16+ years
- **Projects**: 122+ completed
- **Specializations**: Educational Spaces, Commercial Spaces
- **Registration**: Council of Architecture CA/6052/2020
- **Member**: IGBC (since 2020)

## Contact
- **Phone**: +91-11-52701855, +91-9886755841
- **Email**: contact@ritusharmaconst@rediffmail.com
- **Website**: [To be deployed]

## License
© 2024 Ritu Sharma Construction Consultants. All rights reserved.
