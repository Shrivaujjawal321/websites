# Defence Colony Urban Designers - Next.js Website

A modern, production-ready Next.js 14 website for Defence Colony Urban Designers, a premier architecture firm in Connaught Place, Delhi NCR.

## Design Specifications

- **Color Scheme**: Slate Purple / Amethyst
  - Primary: #6b5b95 (Slate Purple)
  - Secondary: #9370db (Amethyst)
  - Light: #f5f3f7
- **Typography**:
  - Headings: Sora
  - Body: Mulish
- **Design Philosophy**: Bold, intentional UI with artistic direction that stands out through thoughtful design decisions

## Features

### Pages
- **Home**: Hero section with animated Background Paths component, services overview, stats, testimonials
- **About**: Company story with Pulse Beams animation, design philosophy, mission/vision, milestones, awards
- **Services**: Detailed service offerings (Hospitality Design, Sustainable Architecture, Commercial Spaces, Healthcare Architecture)
- **Portfolio**: Project showcase with Animated Grid Pattern, categorized projects, statistics
- **Contact**: Contact form, business information, FAQs, map placeholder

### UI Components
1. **Background Paths** (Hero): Animated SVG paths with letter-by-letter text reveal
2. **Pulse Beams** (About): Animated gradient beams with connection points
3. **Animated Grid Pattern** (Portfolio): Dynamic grid with pulsing squares

### Technical Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Radix UI, shadcn/ui architecture
- **Export**: Static HTML export configured

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and navigation
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles and CSS variables
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/
│       ├── button.tsx              # Button component
│       ├── background-paths.tsx    # Hero animation component
│       ├── pulse-beams.tsx         # About section animation
│       └── animated-grid-pattern.tsx # Portfolio animation
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── next.config.js          # Next.js configuration (export mode)
├── tailwind.config.ts      # Tailwind configuration with custom colors
├── tsconfig.json           # TypeScript configuration
├── postcss.config.js       # PostCSS configuration
└── package.json            # Dependencies

```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. Install dependencies:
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

### Build for Production

Build the static export:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This creates an optimized production build in the `out/` directory, ready for deployment to any static hosting service.

### Start Production Server

```bash
npm run start
# or
yarn start
# or
pnpm start
```

## Business Information

- **Firm**: Defence Colony Urban Designers
- **Location**: Connaught Place, Delhi NCR
- **Experience**: 14+ years
- **Specializations**: Hospitality Design, Sustainable Architecture, Commercial Spaces, Healthcare Architecture
- **Projects Completed**: 82+
- **Total Area**: 155,156 sq.ft
- **Team Size**: 8 professionals (including 2 licensed architects)
- **Awards**: 3 industry awards

### Contact Details
- **Phone**: +91-11-69785577
- **Mobile**: +91-8849036576
- **Email**: contact@defencecolonyur@rediffmail.com
- **Registration**: Council of Architecture CA/13455/1999
- **Memberships**: IIA Associate Member, IGBC Certified Professional

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme. Current theme uses:
- Slate Purple (#6b5b95)
- Amethyst (#9370db)

### Typography
Fonts are loaded in `app/layout.tsx`:
- Sora (headings)
- Mulish (body text)

### Content
- Homepage content: `app/page.tsx`
- About content: `app/about/page.tsx`
- Services content: `app/services/page.tsx`
- Portfolio projects: `app/portfolio/page.tsx`
- Contact form: `app/contact/page.tsx`

## Deployment

This site is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

The `out/` directory contains the production-ready static files after running `npm run build`.

## License

Copyright © 2024 Defence Colony Urban Designers. All rights reserved.

## Support

For questions or issues with the website, please contact the development team.
