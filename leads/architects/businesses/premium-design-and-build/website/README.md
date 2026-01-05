# Premium Design & Build - Modern Architecture Website

A sophisticated Next.js 14 website for Premium Design & Build, an architecture firm in Chanakyapuri specializing in Interior Architecture, Healthcare Architecture, and Hospitality Design.

## Design System

### Color Scheme: Feldgrau
A sophisticated dark gray-green color palette that conveys professionalism and timeless elegance:

- **Primary**: `#4D5D53` (Feldgrau-500)
- **Dark**: `#2E3832` (Feldgrau-700)
- **Light Accents**: `#7A8A80` (Feldgrau-300)

### Typography
- **Headings**: Vollkorn (serif) - Elegant and professional
- **Body**: Fira Sans (sans-serif) - Clean and readable

### Advanced UI Components
1. **Background Boxes** - Interactive grid animation on hero sections
2. **Vortex** - Particle animation effect for immersive headers
3. **Animated Grid Pattern** - Dotted surface with dynamic animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Vollkorn, Fira Sans)

## Project Structure

```
website/
├── app/                      # Next.js 14 App Router
│   ├── about/               # About page
│   ├── services/            # Services page
│   ├── portfolio/           # Portfolio page
│   ├── contact/             # Contact page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── ui/                  # UI components
│   │   ├── background-boxes.tsx
│   │   ├── vortex.tsx
│   │   └── animated-grid-pattern.tsx
│   ├── Navbar.tsx           # Navigation component
│   └── Footer.tsx           # Footer component
├── lib/                     # Utility functions
│   └── utils.ts             # Helper functions
├── public/                  # Static assets
│   └── images/              # Image assets
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── next.config.js          # Next.js configuration
└── package.json            # Dependencies

```

## Features

### Pages
1. **Home** - Hero with Background Boxes, stats, services overview, featured projects
2. **About** - Company story with Vortex effect, credentials, values, team info
3. **Services** - Detailed service descriptions with Animated Grid Pattern
4. **Portfolio** - Filterable project gallery with interactive cards
5. **Contact** - Contact form, business info, FAQs

### Key Features
- Fully responsive design
- Advanced animations with Framer Motion
- Accessible components (WCAG AA compliant)
- Static site generation (`output: 'export'`)
- Optimized performance
- SEO-friendly metadata

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm start
```

### Static Export

The site is configured for static export. After building, the static files will be in the `out` directory:

```bash
npm run build
```

## Color Reference

### Feldgrau Palette
```css
feldgrau-50:  #E8EBE9
feldgrau-100: #D1D7D3
feldgrau-200: #A3AFA7
feldgrau-300: #7A8A80  /* Light accent */
feldgrau-400: #5F6E65
feldgrau-500: #4D5D53  /* Primary */
feldgrau-600: #3D4A42
feldgrau-700: #2E3832  /* Dark */
feldgrau-800: #1F2521
feldgrau-900: #0F1311
```

## UI Components Usage

### Background Boxes
```tsx
import { Boxes } from "@/components/ui/background-boxes";

<div className="relative h-screen overflow-hidden bg-feldgrau-900">
  <Boxes />
  <div className="relative z-20">
    {/* Your content */}
  </div>
</div>
```

### Vortex
```tsx
import { Vortex } from "@/components/ui/vortex";

<Vortex
  backgroundColor="#2E3832"
  rangeY={800}
  particleCount={500}
  baseHue={140}
  className="flex items-center justify-center"
>
  {/* Your content */}
</Vortex>
```

### Animated Grid Pattern
```tsx
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

<div className="relative">
  <AnimatedGridPattern
    numSquares={30}
    maxOpacity={0.1}
    duration={3}
    className="text-feldgrau-500"
  />
  {/* Your content */}
</div>
```

## Business Information

- **Company**: Premium Design & Build
- **Location**: Chanakyapuri, Delhi NCR
- **Experience**: 18+ years
- **Specializations**: Interior Architecture, Healthcare Architecture, Hospitality Design
- **Projects**: 25+ completed
- **Team**: 11 professionals including 4 licensed architects
- **Affiliation**: Member of IIID

## Contact

- **Office**: +91-11-81363539
- **Mobile**: +91-8869357278
- **Email**: contact@premiumdesignan@rediffmail.com
- **Projects**: projects@premiumdesignbuild.com

## License

© 2025 Premium Design & Build. All rights reserved.

---

Built with modern web technologies and thoughtful design to showcase architectural excellence.
