# Project Index - Creative Building Designers Website

Complete file reference for the Next.js 14 website transformation.

## 📁 Configuration Files

### Root Configuration
- **`package.json`** - Project dependencies and scripts
- **`next.config.js`** - Next.js configuration (static export enabled)
- **`tsconfig.json`** - TypeScript compiler configuration
- **`tailwind.config.ts`** - Tailwind CSS theme and Ocean Blue colors
- **`postcss.config.js`** - PostCSS configuration for Tailwind
- **`.eslintrc.json`** - ESLint configuration for code quality
- **`.gitignore`** - Git ignore patterns

## 📄 Documentation Files

### Getting Started
- **`README.md`** - Complete project documentation and overview
- **`QUICKSTART.md`** - Fast setup guide for developers
- **`DEPLOYMENT.md`** - Deployment instructions for various platforms
- **`PROJECT_SUMMARY.md`** - Technical summary and design decisions
- **`PROJECT_INDEX.md`** - This file

## 🎨 Application Files

### Root Layout & Styles
```
app/
├── layout.tsx          # Root layout with Prata + Nunito Sans fonts
└── globals.css         # Global Tailwind styles and custom utilities
```

**layout.tsx**:
- Implements Prata (headings) and Nunito Sans (body) fonts
- Sets up metadata for SEO
- Configures root HTML structure

**globals.css**:
- Tailwind directives
- Ocean Blue color scheme variables
- Custom component classes (btn-primary, btn-secondary)
- Scrollbar styling
- Selection colors

### Page Components

```
app/
├── page.tsx                    # Home page
├── about/page.tsx              # About page
├── services/page.tsx           # Services page
├── portfolio/page.tsx          # Portfolio page
└── contact/page.tsx            # Contact page
```

#### **page.tsx** (Home)
**Sections**:
- Hero with Vortex animation
- Services overview (2 specializations)
- Featured projects grid (3 items)
- Statistics section (4 metrics)
- CTA section

**Components Used**: Vortex, BackgroundPaths, Navbar, Footer

#### **about/page.tsx**
**Sections**:
- Hero with BackgroundPaths
- Company story with image
- Core values (4 cards)
- Design philosophy
- Statistics

**Features**: Side-by-side layouts, icon cards, narrative content

#### **services/page.tsx**
**Sections**:
- Hero section
- 6 service cards with features
- 5-step process timeline
- CTA section

**Services**: Healthcare, Landscape, Commercial, Residential, Planning, Consultation

#### **portfolio/page.tsx**
**Sections**:
- Hero section
- Category filter buttons
- Project grid (9 projects)
- Statistics bar

**Features**:
- Filterable by category (All, Healthcare, Landscape, Commercial, Residential)
- Animated grid transitions
- Project metadata display

#### **contact/page.tsx**
**Sections**:
- Hero section
- Contact info cards (4)
- Contact form with validation
- Why Choose Us section
- Office location placeholder

**Form Features**:
- Full validation
- Project type dropdown
- Success state animation
- Email, phone, subject, message fields

## 🧩 Component Files

### Layout Components

```
components/
├── Navbar.tsx                  # Site navigation
└── Footer.tsx                  # Site footer
```

#### **Navbar.tsx**
**Features**:
- Fixed position with scroll effect
- Mobile hamburger menu
- Smooth background transition
- Gradient logo
- Responsive design

#### **Footer.tsx**
**Sections**:
- Brand information with logo
- Services links
- Company links
- Contact information
- Social media icons
- Copyright and legal links

### UI Components

```
components/ui/
├── vortex.tsx                  # Vortex particle animation
└── background-paths.tsx        # Flowing path animation
```

#### **vortex.tsx**
**Purpose**: Hero section particle animation
**Technology**: Canvas API with particle system
**Customizable**:
- Particle count
- Base hue (Ocean Blue default)
- Animation speed
- Particle size
- Background color

**Props**:
```typescript
{
  particleCount?: number;
  baseHue?: number;
  baseSpeed?: number;
  rangeSpeed?: number;
  baseRadius?: number;
  rangeRadius?: number;
  backgroundColor?: string;
}
```

#### **background-paths.tsx**
**Purpose**: Background decoration with flowing paths
**Technology**: Canvas API with sine wave mathematics
**Customizable**:
- Path color
- Path count
- Animation duration

**Props**:
```typescript
{
  pathColor?: string;
  pathCount?: number;
  duration?: number;
}
```

## 🛠 Utility Files

```
lib/
└── utils.ts                    # Utility functions
```

**Functions**:
- `cn()` - Class name merger (clsx + tailwind-merge)
- `formatDate()` - Date formatting helper
- `scrollToElement()` - Smooth scroll utility

## 🖼 Asset Files

```
public/
└── images/
    └── README.md               # Image requirements guide
```

**Required Images**:
- `hero-bg.jpg` (1920x1080px)
- `about-hero.jpg` (1200x800px)
- `project-1.jpg` to `project-6.jpg` (1200x800px each)

**Image Guidelines**: See `public/images/README.md`

## 📊 Project Statistics

### Code Distribution
- **Pages**: 5 (Home, About, Services, Portfolio, Contact)
- **Components**: 4 (Navbar, Footer, Vortex, BackgroundPaths)
- **TypeScript Files**: 10
- **Configuration Files**: 6
- **Documentation Files**: 5

### Lines of Code (Approximate)
- **Pages**: ~2,500 lines
- **Components**: ~800 lines
- **Styles**: ~200 lines
- **Configuration**: ~200 lines
- **Total**: ~3,700 lines

## 🎯 Key Technologies

### Frontend Framework
- **Next.js 14.2.5** - React framework with App Router
- **React 18.2.0** - UI library
- **TypeScript 5.3.3** - Type safety

### Styling
- **Tailwind CSS 3.4.1** - Utility-first CSS
- **PostCSS 8.4.33** - CSS processing
- **Autoprefixer 10.4.17** - Vendor prefixes

### Animation
- **Framer Motion 11.0.0** - Page and component animations
- **Canvas API** - Custom particle and path animations

### UI Elements
- **Lucide React 0.344.0** - Icon library
- **clsx + tailwind-merge** - Conditional styling

### 3D Graphics
- **Three.js 0.160.0** - 3D library (for future enhancements)
- **@react-three/fiber 8.15.0** - React renderer for Three.js

## 🎨 Design System

### Colors (Ocean Blue Scheme)
```css
Ocean: #0077cc (primary)
Ocean Dark: #00447a
Ocean Light: #4db4ff
Sand Light: #fafaf9
Sand Dark: #292524
```

### Typography
```css
Headings: 'Prata', serif
Body: 'Nunito Sans', sans-serif

Sizes:
- Display: clamp(3rem, 10vw, 6rem)
- H1: clamp(2.5rem, 5vw, 4rem)
- H2: clamp(2rem, 4vw, 3rem)
- H3: clamp(1.5rem, 3vw, 2rem)
- Body: clamp(1rem, 2vw, 1.125rem)
```

### Spacing
```css
Section Padding: py-16 md:py-24
Container: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
```

### Animation Timings
```css
Quick: 200ms
Normal: 400ms
Slow: 600ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
```

## 🔧 npm Scripts

```json
{
  "dev": "next dev",           // Development server
  "build": "next build",       // Production build
  "start": "next start",       // Production preview
  "lint": "next lint"          // Code linting
}
```

## 📱 Responsive Breakpoints

```css
Mobile:  Default (< 768px)
Tablet:  md: (768px+)
Desktop: lg: (1024px+)
Large:   xl: (1280px+)
XLarge:  2xl: (1536px+)
```

## 🔐 SEO Configuration

### Metadata (layout.tsx)
- **Title**: "Creative Building Designers - Industrial Chic Architecture"
- **Description**: "Sustainable design that respects environment and culture..."
- **Keywords**: architecture, healthcare architecture, landscape architecture, etc.

## 🚀 Build Output

### Static Export (`npm run build`)
```
out/
├── index.html
├── about.html
├── services.html
├── portfolio.html
├── contact.html
├── _next/
│   ├── static/
│   └── ...
└── images/
```

## 📋 File Dependencies

### Critical Dependencies
```
page.tsx → Navbar, Footer, Vortex, BackgroundPaths
about/page.tsx → Navbar, Footer, BackgroundPaths
services/page.tsx → Navbar, Footer, BackgroundPaths
portfolio/page.tsx → Navbar, Footer, BackgroundPaths
contact/page.tsx → Navbar, Footer, BackgroundPaths
All components → lib/utils.ts (cn function)
```

## 🎯 Business Context

### Firm Details
- **Name**: Creative Building Designers
- **Location**: Noida Sector 18
- **Experience**: 8 years
- **Specialization**: Healthcare & Landscape Architecture
- **Design Style**: Industrial Chic
- **Philosophy**: Sustainable design respecting environment and culture

### Key Differentiators
- Healthcare architecture expertise
- Landscape architecture specialization
- Industrial chic aesthetic
- Sustainable design focus
- 150+ completed projects
- 95% client satisfaction

## ✅ Completion Checklist

### Completed ✓
- [x] Next.js 14 setup with static export
- [x] Ocean Blue color scheme implementation
- [x] Prata + Nunito Sans typography
- [x] Vortex animation component
- [x] Background Paths component
- [x] 5 pages (Home, About, Services, Portfolio, Contact)
- [x] Responsive Navbar with mobile menu
- [x] Comprehensive Footer
- [x] Framer Motion animations
- [x] TypeScript throughout
- [x] Tailwind CSS configuration
- [x] Complete documentation

### Pending (Before Launch)
- [ ] Add actual images to public/images/
- [ ] Backend for contact form
- [ ] Google Analytics integration
- [ ] SEO optimization (meta images, etc.)
- [ ] Performance testing
- [ ] Cross-browser testing
- [ ] Deploy to production

## 📞 Support Reference

### Documentation Files
- Setup: `QUICKSTART.md`
- Deployment: `DEPLOYMENT.md`
- Overview: `README.md`
- Technical: `PROJECT_SUMMARY.md`
- This Index: `PROJECT_INDEX.md`

### External Resources
- Next.js: https://nextjs.org/docs
- Tailwind: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/

---

**Last Updated**: 2025
**Status**: ✅ Complete and ready for image addition + deployment
**Framework**: Next.js 14
**Design**: Ocean Blue with Prata + Nunito Sans
**Components**: Vortex + Background Paths
