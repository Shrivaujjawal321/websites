# Karan Verma Building Designers - Next.js Website

A modern, production-ready website built with Next.js 14, TypeScript, and Tailwind CSS featuring custom UI components and a distinctive vermillion/orange-red color scheme.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** with custom color scheme (Vermillion/Orange-Red)
- **Framer Motion** for animations
- **Custom UI Components**:
  - Background Boxes (Hero section)
  - Pulse Beams (About page)
  - Animated Tooltip (Team section)
- **Responsive Design** - Mobile-first approach
- **SEO Optimized** - Meta tags and semantic HTML
- **Static Export** - Ready for deployment

## Design Philosophy

This website follows a bold, art-driven UI design approach with:

- **Typography**: Aleo (headings) and Mukta (body text)
- **Color Scheme**:
  - Primary: Vermillion (#e34234)
  - Secondary: Tomato (#ff6347)
  - Dark: #1a1210
- **Components**: Distinctive, context-aware, and visually opinionated
- **Accessibility**: WCAG AA compliant color contrasts

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Homepage with Background Boxes
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx       # About page with Pulse Beams
│   ├── services/
│   │   └── page.tsx       # Services page
│   ├── portfolio/
│   │   └── page.tsx       # Portfolio page
│   └── contact/
│       └── page.tsx       # Contact page with form
├── components/
│   ├── navbar.tsx         # Navigation component
│   ├── footer.tsx         # Footer component
│   └── ui/
│       ├── background-boxes.tsx
│       ├── pulse-beams.tsx
│       └── animated-tooltip.tsx
├── lib/
│   └── utils.ts           # Utility functions (cn)
├── public/                # Static assets
├── package.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. Navigate to the website directory:
```bash
cd website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build for production:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This will create a static export in the `out/` directory.

### Start Production Server

```bash
npm run start
# or
yarn start
# or
pnpm start
```

## Pages

- **Home** (`/`) - Hero with Background Boxes, stats, services overview, testimonials
- **About** (`/about`) - Company story with Pulse Beams, philosophy, team with Animated Tooltips
- **Services** (`/services`) - Healthcare Architecture and Urban Planning services
- **Portfolio** (`/portfolio`) - Project showcase with categories
- **Contact** (`/contact`) - Contact form, business info, FAQs

## Custom Components

### Background Boxes
Located on the homepage hero section. Creates an interactive grid background with hover effects in the vermillion color scheme.

### Pulse Beams
Featured on the About page. Animated SVG beams that create a dynamic, technical aesthetic with the brand colors.

### Animated Tooltip
Used in the team section on the About page. Interactive profile images with animated tooltips showing team member information.

## Color Customization

The color scheme is defined in `tailwind.config.ts`:

```typescript
colors: {
  vermillion: {
    DEFAULT: '#e34234',
    // ... shades
  },
  tomato: {
    DEFAULT: '#ff6347',
    // ... shades
  },
  dark: {
    DEFAULT: '#1a1210',
    // ... shades
  },
}
```

## Typography

Custom fonts loaded via Next.js font optimization:

- **Aleo** - Serif font for headings
- **Mukta** - Sans-serif font for body text

## Business Information

- **Company**: Karan Verma Building Designers
- **Location**: Shahdara, Delhi NCR
- **Experience**: 9+ years
- **Projects**: 87+ completed
- **Specialties**: Healthcare Architecture, Urban Planning
- **Contact**:
  - Phone: +91-9993496717
  - Email: contact@karanvermabuild@yahoo.com

## Deployment

The project is configured for static export (`output: 'export'` in `next.config.js`).

### Deploy to Static Hosting

1. Build the project: `npm run build`
2. The `out/` directory contains the static files
3. Upload to any static hosting service (Netlify, Vercel, GitHub Pages, etc.)

### Vercel (Recommended)

```bash
vercel deploy
```

## License

© 2024 Karan Verma Building Designers. All rights reserved.

## Support

For questions or support, contact:
- Email: contact@karanvermabuild@yahoo.com
- Phone: +91-9993496717
