# Nexus Design Studio - Quick Start Guide

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14.2.5
- React 18.3.1
- TypeScript 5.5.4
- Tailwind CSS 3.4.7
- Framer Motion 11.3.19
- Lucide React (icons)
- And all other dependencies

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
```

This creates an optimized production build and exports static files to the `out` directory.

## Project Structure

```
nexus-design-studio/website/
│
├── app/                          # Next.js App Router pages
│   ├── about/page.tsx           # About page
│   ├── contact/page.tsx         # Contact page with form
│   ├── portfolio/page.tsx       # Portfolio gallery
│   ├── services/page.tsx        # Services details
│   ├── globals.css              # Global styles with Burnt Umber theme
│   ├── layout.tsx               # Root layout with Navbar/Footer
│   └── page.tsx                 # Home page
│
├── components/
│   ├── ui/                      # Custom UI components
│   │   ├── animated-grid-pattern.tsx    # Dotted surface animation
│   │   ├── animated-tooltip.tsx         # Team member tooltips
│   │   ├── background-paths.tsx         # Animated SVG backgrounds
│   │   └── button.tsx                   # Custom button component
│   ├── Footer.tsx               # Site footer
│   └── Navbar.tsx               # Navigation bar
│
├── lib/
│   └── utils.ts                 # Utility functions (cn helper)
│
├── public/
│   └── favicon.ico              # Site favicon
│
├── next.config.js               # Next.js configuration (static export)
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies and scripts
```

## Pages Overview

### Home (`/`)
- Hero section with animated grid pattern
- Team member avatars with tooltips
- Statistics (96+ projects, 20 years, etc.)
- Services overview
- Featured projects
- Why choose us
- Call to action

### About (`/about`)
- Company story
- Credentials grid
- Core values
- Areas of expertise
- Studio location

### Services (`/services`)
- Urban Planning
- Educational Spaces
- Hospitality Design
- Heritage Conservation
- Process timeline
- Feature lists

### Portfolio (`/portfolio`)
- Filterable project gallery
- Categories: All, Commercial, Residential, Educational, Hospitality, Heritage
- 9 project showcases
- Project details (location, year, category)

### Contact (`/contact`)
- Contact form
- Contact information cards
- Phone, email, address
- Office hours
- Map section

## Design System

### Colors (Burnt Umber Theme)

```css
Primary (Burnt Umber): #8B4513
Dark: #5C2E0A
Light Accents: #D2A679
```

### Typography

```css
Headings: Cinzel (serif)
Body: Lato (sans-serif)
```

### Breakpoints

```css
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1400px
```

## Custom UI Components

### 1. Animated Grid Pattern

```tsx
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

<AnimatedGridPattern
  numSquares={30}
  maxOpacity={0.15}
  duration={3}
  repeatDelay={1}
/>
```

**Props:**
- `numSquares`: Number of animated squares
- `maxOpacity`: Maximum opacity of squares
- `duration`: Animation duration
- `repeatDelay`: Delay between repeats

### 2. Animated Tooltip

```tsx
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const team = [
  {
    id: 1,
    name: "John Doe",
    designation: "Architect",
    image: "/path/to/image.jpg"
  }
];

<AnimatedTooltip items={team} />
```

### 3. Background Paths

```tsx
import { BackgroundPaths } from "@/components/ui/background-paths";

<BackgroundPaths title="Your Title" showButton={true} />
```

## Development Tips

### Adding a New Page

1. Create a new folder in `app/`
2. Add a `page.tsx` file
3. The route is automatically created

Example:
```
app/blog/page.tsx → /blog
```

### Modifying Colors

Edit `app/globals.css`:

```css
:root {
  --primary: 25 65% 31%; /* Change these HSL values */
  --secondary: 33 48% 64%;
}
```

### Adding Icons

Using Lucide React:

```tsx
import { Building2, Phone, Mail } from "lucide-react";

<Building2 className="w-6 h-6 text-primary" />
```

### Using Animations

```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  Your content
</motion.div>
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project on Vercel
3. Deploy automatically

### Netlify

1. Connect repository
2. Build command: `npm run build`
3. Publish directory: `out`

### Manual Static Hosting

1. Run `npm run build`
2. Upload contents of `out` directory
3. Configure server for SPA routing

## Environment Variables

If you need environment variables, create `.env.local`:

```
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_CONTACT_EMAIL=your_email
```

Access in code:
```tsx
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

## Common Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build and export static site
npm start            # Start production server (not needed for static export)

# Code Quality
npm run lint         # Run ESLint
```

## Contact Information

**Nexus Design Studio**
- Address: Gurugram DLF Phase 1, Delhi NCR, India
- Phone: +91-11-92771443, +91-8881634809
- Email: contact@nexusdesignstud@gmail.com
- Hours: Mon-Fri 10AM-6PM, Sat 10AM-2PM

## Support

For questions or issues:
1. Check the README.md
2. Review IMPLEMENTATION_REPORT.md
3. Check Next.js documentation: https://nextjs.org/docs

## License

© 2025 Nexus Design Studio. All rights reserved.
