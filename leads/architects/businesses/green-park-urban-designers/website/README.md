# Green Park Urban Designers - Modern Website

A modern, production-ready Next.js 14 website for Green Park Urban Designers, an architecture firm specializing in Urban Planning, Educational Spaces, Interior Architecture, and Hospitality Design.

## Features

- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Advanced UI Components**:
  - Vortex effect (hero section with animated particles)
  - Background Boxes (interactive grid animation)
  - Animated Grid Pattern (dotted surface effect)
- **Responsive Design**: Mobile-first approach with seamless adaptation across all devices
- **Custom Color Scheme**: Lavender/Violet themed (#967bb6 primary, #8a2be2 violet, #f5f0fa light)
- **Typography**: Literata for headings, Work Sans for body text
- **Static Export Ready**: Configured for static site generation with `output: 'export'`

## Design Philosophy

The website follows a bold, art-driven UI design philosophy:
- **Expressive Typography**: Character-rich typefaces that communicate brand voice
- **Opinionated Color Palette**: High-contrast, sophisticated lavender and violet theme
- **Purposeful Motion**: Framer Motion animations that enhance storytelling
- **Layered Backgrounds**: Depth through gradients, patterns, and spatial design
- **Accessibility First**: WCAG AA compliant color combinations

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
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── animated-grid-pattern.tsx
│   │   ├── background-boxes.tsx
│   │   └── vortex.tsx
│   ├── footer.tsx
│   └── navbar.tsx
├── lib/
│   └── utils.ts
├── public/
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Pages

1. **Home** (`/`) - Hero with Vortex effect, services overview, stats, testimonial
2. **About** (`/about`) - Company story, design philosophy, mission/vision, awards
3. **Services** (`/services`) - Detailed service descriptions with Background Boxes effect
4. **Portfolio** (`/portfolio`) - Project showcase with Animated Grid Pattern
5. **Contact** (`/contact`) - Contact form, business information, FAQs

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

Generate static export:

```bash
npm run build
```

This will create an optimized production build in the `out` directory.

### Preview Production Build

```bash
npm run start
```

## Key Dependencies

- **Next.js 14.2.3**: React framework with App Router
- **React 18.2.0**: UI library
- **TypeScript 5.4.5**: Type safety
- **Tailwind CSS 3.4.3**: Utility-first CSS
- **Framer Motion 11.2.10**: Animation library
- **Simplex Noise 4.0.1**: Noise generation for Vortex effect
- **Lucide React 0.379.0**: Icon library

## Design Tokens

### Colors
- Lavender 50: `#faf8fc`
- Lavender 100: `#f5f0fa`
- Lavender 600: `#967bb6`
- Violet: `#8a2be2`

### Typography
- Headings: Literata (serif)
- Body: Work Sans (sans-serif)

## Business Information

- **Name**: Green Park Urban Designers
- **Location**: Mayur Vihar, Delhi NCR
- **Experience**: 13+ years
- **Projects**: 114+ completed
- **Phone**: +91-11-66234511, +91-7021965287
- **Email**: contact@greenparkurband@outlook.com
- **COA Registration**: CA/7084/2007
- **Affiliations**: IGBC (since 2016), IIA (since 2014)

## Awards

1. World Architecture Festival Award Nominee (2018)
2. NDTV Design and Architecture Award (2023)
3. Trends Excellence Award for Architecture (2024)

## Configuration Notes

- Static export enabled (`output: 'export'` in next.config.js)
- Images unoptimized for static hosting
- Google Fonts loaded via Next.js font optimization
- Tailwind CSS with custom color scheme
- TypeScript strict mode enabled

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

## Performance Optimizations

- Font optimization with Next.js
- Component-level code splitting
- Lazy loading for animations
- Optimized CSS with Tailwind purge
- Static generation for fast loading

## License

Proprietary - Green Park Urban Designers

---

Built with attention to detail and commitment to excellence.
