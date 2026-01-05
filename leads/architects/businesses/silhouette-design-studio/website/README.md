# Silhouette Design Studio - Modern Next.js Website

A sophisticated, modern website for Silhouette Design Studio, an architectural firm specializing in Heritage Conservation, Hospitality Design, Interior Architecture, and Healthcare Architecture.

## Design Features

### Unique Color Scheme
- **Primary Color**: Mauve Taupe (#915F6D) - sophisticated grayish-pink
- **Dark Accent**: #6A454F
- **Light Accent**: #B8899A
- Creates a warm, elegant, and distinctive brand identity

### Typography
- **Headings**: Rozha One - elegant serif font for dramatic impact
- **Body Text**: Encode Sans - clean, readable sans-serif

### Advanced UI Components
- **Canvas Reveal Effect**: Interactive WebGL-powered animations on service cards
- **Pulse Beams**: Animated SVG connection beams on the contact page
- **Animated Grid Patterns**: Subtle background animations for depth and visual interest

### Design Principles
- Bold, intentional, and deeply human digital interface
- No generic startup aesthetics - unique to Silhouette's brand
- Accessibility-first with WCAG AA compliance
- Grain textures and layered gradients for sophisticated depth
- Purposeful animations that enhance storytelling

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js + React Three Fiber
- **Icons**: Lucide React
- **Build**: Static export ready

## Project Structure

```
website/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── animated-grid.tsx
│   │   ├── canvas-reveal-effect.tsx
│   │   └── pulse-beams.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── images/
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Pages

### Home (`/`)
- Hero section with animated grid background
- About preview with statistics
- Services showcase with Canvas Reveal effects
- Call-to-action section

### About (`/about`)
- Company story and mission
- Credentials showcase
- Core values presentation
- Team statistics

### Services (`/services`)
- Detailed service descriptions
- Interactive service cards with Canvas Reveal
- Process timeline
- Deliverables for each service

### Portfolio (`/portfolio`)
- Filterable project grid
- Project showcase with hover effects
- Category filtering
- Project statistics

### Contact (`/contact`)
- Contact form
- Pulse Beams animation background
- Contact information cards
- Office location details

## Getting Started

### Installation

```bash
# Navigate to the website directory
cd website

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
# Create optimized production build
npm run build
```

The static site will be exported to the `out` directory.

### Preview Production Build

```bash
# Build and start production server
npm run build
npm run start
```

## Business Information

- **Business Name**: Silhouette Design Studio
- **Location**: Punjabi Bagh, Delhi NCR
- **Phone**: +91-11-39283399
- **Email**: info@silhouettedesig.com
- **Experience**: 19 years
- **Team Size**: 14 professionals
- **Completed Projects**: 36+

## Services

1. **Heritage Conservation**
   - Historical research and documentation
   - Restoration planning and design
   - Material analysis and conservation

2. **Hospitality Design**
   - Hotel and resort design
   - Restaurant and café concepts
   - Guest experience planning

3. **Interior Architecture**
   - Space planning and layout
   - Material and finish selection
   - Custom furniture design

4. **Healthcare Architecture**
   - Patient-centered design
   - Medical equipment planning
   - Infection control strategies

## Design System

### Colors
```css
--primary: #915F6D
--primary-dark: #6A454F
--primary-light: #B8899A
--mauve-50: #faf8f9
--mauve-100: #f5f0f2
--mauve-900: #4a323a
```

### Typography Scale
- Display: Rozha One (headings)
- Body: Encode Sans (paragraphs, UI)

### Spacing
- Uses Tailwind's default spacing scale
- Container max-width with responsive padding

## Performance Optimizations

- Static site generation for optimal performance
- Image optimization via Next.js
- Code splitting and lazy loading
- Minimal JavaScript bundle
- CSS optimization with Tailwind

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Silhouette Design Studio. All rights reserved.

## Support

For any questions or support, please contact:
- Email: info@silhouettedesig.com
- Phone: +91-11-39283399
