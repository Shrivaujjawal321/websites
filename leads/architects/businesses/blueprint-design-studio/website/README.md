# Blueprint Design Studio - Next.js 14 Website

A modern, elegant architectural website built with Next.js 14, featuring stunning animations and a sophisticated design system.

## Design System

### Color Scheme
- **Primary**: Stone/Warm Gray (Stone 50-900)
- **Accent**: Bronze (#cd7f32, #b8732d, #996528)
- **Background**: Stone 50 (#fafaf9)
- **Text**: Stone 900 (#1c1917)

### Typography
- **Headings**: Cormorant (Serif) - Bold, elegant display font
- **Body**: Karla (Sans-serif) - Clean, readable body text

### UI Components
- **Vortex**: Animated particle effect for hero section
- **Icon Cloud**: Interactive 3D icon cloud (ready to integrate)
- Smooth animations with Framer Motion
- Responsive design with Tailwind CSS

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and theme
│   ├── page.tsx            # Home page with Vortex hero
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   ├── contact/
│   │   └── page.tsx        # Contact page with form
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   ├── theme-provider.tsx  # Theme provider
│   └── ui/
│       ├── vortex.tsx      # Vortex animation component
│       └── icon-cloud.tsx  # Icon cloud component
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   └── images/             # Image assets
├── next.config.js          # Next.js configuration (static export)
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Pages Created

1. **Home** (`/`)
   - Hero section with Vortex animation
   - About preview with stats
   - Featured projects grid
   - Services preview
   - CTA section

2. **About** (`/about`)
   - Company story
   - Credentials and stats
   - Core values
   - CTA section

3. **Services** (`/services`)
   - Healthcare Architecture
   - Educational Spaces
   - Process overview
   - Features and benefits

4. **Portfolio** (`/portfolio`)
   - Project showcase grid (4 projects)
   - Project categories
   - Portfolio stats
   - CTA section

5. **Contact** (`/contact`)
   - Contact information
   - Interactive form with validation
   - Success message animation
   - Map placeholder

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Move images from assets/images to public/images:
```bash
# Windows
xcopy assets\images\*.png public\images\ /Y

# Linux/Mac
cp assets/images/*.png public/images/
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm start
```

## Key Features

### Components
- **Vortex Animation**: Dynamic particle effect on hero section (stone/bronze theme)
- **Responsive Navbar**: Mobile-friendly with animated menu
- **Footer**: Three-column layout with bronze accents
- **Forms**: Contact form with validation and success states

### Design Highlights
- Stone/Warm Gray color palette with bronze accents
- Cormorant + Karla font pairing
- Smooth Framer Motion animations
- Hover effects and transitions
- Mobile-responsive design
- Static export ready (output: 'export')

### Performance
- Next.js 14 with App Router
- Static site generation
- Optimized images
- CSS-in-JS with Tailwind
- Minimal JavaScript bundle

## Business Information

**Blueprint Design Studio**
- Location: Vasant Vihar, Delhi NCR
- Experience: 19 years
- Specializations: Healthcare Architecture, Educational Spaces
- Projects: 35+ completed
- Team: 3 professional members
- Contact: +91-11-61989362, info@blueprintdesign.com

## Technologies Used

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **3D Graphics**: Three.js, React Three Fiber
- **Effects**: Simplex Noise (Vortex)
- **Theme**: next-themes
- **Fonts**: Google Fonts (Cormorant, Karla)

## Color Reference

```css
/* Stone Palette */
--stone-50: #fafaf9
--stone-100: #f5f5f4
--stone-200: #e7e5e4
--stone-300: #d6d3d1
--stone-700: #44403c
--stone-800: #292524
--stone-900: #1c1917

/* Bronze Accents */
--bronze-400: #cd7f32
--bronze-500: #b8732d
--bronze-600: #996528
```

## Notes

- All images should be placed in `public/images/` directory
- Static export configured for deployment
- Theme provider ready for dark mode (currently light mode)
- Icon cloud component included but not implemented (can be added to services/portfolio)

## License

Private - Blueprint Design Studio
