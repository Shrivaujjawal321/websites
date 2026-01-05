# Project Structure

```
hauz-khas-architecture-studio/website/
│
├── 📁 app/                          # Next.js App Router
│   ├── 📄 layout.tsx                # Root layout (Navbar + Footer)
│   ├── 📄 page.tsx                  # Home page (Vortex Hero)
│   ├── 📄 globals.css               # Global styles + fonts
│   │
│   ├── 📁 about/
│   │   └── 📄 page.tsx              # About page (Pulse Beams Hero)
│   │
│   ├── 📁 services/
│   │   └── 📄 page.tsx              # Services page
│   │
│   ├── 📁 portfolio/
│   │   └── 📄 page.tsx              # Portfolio page (Animated Grid Hero)
│   │
│   └── 📁 contact/
│       └── 📄 page.tsx              # Contact page (Form)
│
├── 📁 components/
│   ├── 📄 navbar.tsx                # Navigation component
│   ├── 📄 footer.tsx                # Footer component
│   │
│   └── 📁 ui/
│       ├── 📄 vortex.tsx            # Particle animation component
│       ├── 📄 pulse-beams.tsx       # SVG beam animation component
│       └── 📄 animated-grid-pattern.tsx  # Grid animation component
│
├── 📁 lib/
│   └── 📄 utils.ts                  # Utility functions (cn)
│
├── 📁 public/                       # Static assets directory
│
├── ⚙️ package.json                  # Dependencies & scripts
├── ⚙️ next.config.js                # Next.js configuration
├── ⚙️ tsconfig.json                 # TypeScript configuration
├── ⚙️ tailwind.config.ts            # Tailwind CSS configuration
├── ⚙️ postcss.config.js             # PostCSS configuration
├── ⚙️ .eslintrc.json                # ESLint configuration
├── ⚙️ .gitignore                    # Git ignore patterns
│
├── 📖 README.md                     # Quick start guide
├── 📖 PROJECT_DOCUMENTATION.md      # Comprehensive docs
├── 📖 IMPLEMENTATION_SUMMARY.md     # Implementation details
└── 📖 STRUCTURE.md                  # This file
```

## Page Routes

```
/                → Home (Vortex hero, services, stats, CTA)
/about           → About (Pulse Beams hero, story, values, team)
/services        → Services (3 services, process, CTA)
/portfolio       → Portfolio (Animated Grid hero, projects, stats)
/contact         → Contact (Form, contact info, map)
```

## Component Hierarchy

```
RootLayout (layout.tsx)
├── Navbar
├── [Page Content]
│   ├── Home Page
│   │   ├── Vortex (Hero)
│   │   ├── Services Section
│   │   ├── Stats Section
│   │   └── CTA Section
│   │
│   ├── About Page
│   │   ├── PulseBeams (Hero)
│   │   ├── Story Section
│   │   ├── Values Section
│   │   └── Team Section
│   │
│   ├── Services Page
│   │   ├── Hero Section
│   │   ├── Services Grid
│   │   ├── Process Section
│   │   └── CTA Section
│   │
│   ├── Portfolio Page
│   │   ├── AnimatedGridPattern (Hero)
│   │   ├── Projects Grid
│   │   ├── Stats Section
│   │   └── CTA Section
│   │
│   └── Contact Page
│       ├── Hero Section
│       ├── Contact Info + Form
│       └── Quick Links
│
└── Footer
```

## Color System

```
Midnight Theme (Primary)
├── midnight        #191970
├── midnight-dark   #0f0f3f
└── midnight-light  #2d2d8f

Navy Theme (Secondary)
├── navy           #000080
├── navy-dark      #000050
└── navy-light     #0000b0

Light Theme (Text/Accents)
├── light          #e8ecf4
├── light-dark     #d0d8e8
└── light-darker   #b8c4dc
```

## Typography System

```
Headings (font-spectral)
├── h1: text-4xl → text-6xl (responsive)
├── h2: text-3xl → text-4xl
└── h3: text-xl → text-2xl

Body (font-jost)
├── Regular: 400
├── Medium: 500
└── Semibold: 600
```

## Animation Components

```
1. Vortex
   ├── Location: Home hero
   ├── Effect: Particle flow animation
   ├── Particles: 500
   └── Hue: 240 (Navy/Blue)

2. PulseBeams
   ├── Location: About hero
   ├── Effect: Animated connection lines
   ├── Beams: 3 paths
   └── Colors: Navy gradient

3. AnimatedGridPattern
   ├── Location: Portfolio hero
   ├── Effect: Pulsing grid squares
   ├── Squares: 30
   └── Duration: 3s
```

## Dependencies Overview

```
Core Framework
├── next: ^14.2.5
├── react: ^18.3.1
└── react-dom: ^18.3.1

Animation & Effects
├── framer-motion: ^11.3.19
├── simplex-noise: ^4.0.1
├── react-icon-cloud: ^4.1.4
└── next-themes: ^0.3.0

UI & Icons
├── lucide-react: ^0.428.0
├── clsx: ^2.1.1
└── tailwind-merge: ^2.4.0

Styling
├── tailwindcss: ^3.4.7
├── postcss: ^8.4.40
└── autoprefixer: ^10.4.20

TypeScript
├── typescript: ^5.5.4
├── @types/node: ^22.0.0
├── @types/react: ^18.3.3
└── @types/react-dom: ^18.3.0
```

## Build Output Structure

```
out/                      # Static export output
├── index.html           # Home page
├── about.html           # About page
├── services.html        # Services page
├── portfolio.html       # Portfolio page
├── contact.html         # Contact page
├── _next/
│   ├── static/
│   │   ├── chunks/     # JavaScript chunks
│   │   └── css/        # CSS files
│   └── ...
└── ...
```

## Responsive Breakpoints

```
Mobile First Approach

sm:   640px   (Tablets)
md:   768px   (Small laptops)
lg:   1024px  (Desktops)
xl:   1280px  (Large desktops)
2xl:  1536px  (Extra large screens)
```

## Key Files Explained

### Configuration Files
- `next.config.js` - Enables static export
- `tailwind.config.ts` - Custom midnight/navy colors
- `tsconfig.json` - TypeScript strict mode
- `package.json` - All dependencies listed

### Core Files
- `app/layout.tsx` - Wraps all pages with nav/footer
- `app/globals.css` - Imports fonts, sets defaults
- `lib/utils.ts` - cn() helper for class merging

### Page Files
- Each page is self-contained
- Uses "use client" for client-side features
- Imports needed components and icons

### Component Files
- UI components in `/components/ui`
- Layout components in `/components`
- All fully typed with TypeScript

---

This structure provides:
✅ Clear separation of concerns
✅ Scalable architecture
✅ Easy maintenance
✅ Type safety throughout
✅ Optimal build output
