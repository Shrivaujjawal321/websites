# Greater Kailash Design Workshop Website

A modern, production-ready Next.js 14 website for Greater Kailash Design Workshop - a 16-year-old architecture firm in Defence Colony specializing in Landscape Architecture, Healthcare Architecture, and Residential Design.

## Features

### Design & Technology
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Mustard/Ochre Color Scheme** (#ffdb58 primary, #cc7722 ochre, #2a2517 dark)
- **Custom Fonts**: Lexend (headings) and DM Sans (body)

### UI Components
1. **Background Boxes** - Interactive animated grid for hero section
2. **Pulse Beams** - SVG-based animated beams for about page
3. **Animated Grid Pattern** - Dynamic grid pattern for portfolio page

### Pages
- **Home** - Hero with background boxes, services overview, stats, testimonials
- **About** - Company story with pulse beams, philosophy, milestones, awards
- **Services** - Detailed service descriptions with process breakdown
- **Portfolio** - Project showcase with animated grid pattern
- **Contact** - Contact form, information, and FAQs

### Key Features
- Fully responsive design
- Accessible (WCAG AA compliant color contrast)
- SEO optimized with metadata
- Static export ready
- Mobile-first navigation with hamburger menu
- Smooth animations and transitions
- Professional color palette with mustard/ochre accents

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
│   │   ├── background-boxes.tsx
│   │   ├── pulse-beams.tsx
│   │   └── animated-grid-pattern.tsx
│   ├── navbar.tsx
│   └── footer.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── (static assets)
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

To create a static export:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This will generate a static site in the `out/` directory that can be deployed to any static hosting service.

## Dependencies

### Production Dependencies
- `next` (14.2.5) - React framework
- `react` (18.3.1) - UI library
- `react-dom` (18.3.1) - React DOM bindings
- `framer-motion` (11.3.24) - Animation library
- `lucide-react` (0.428.0) - Icon library
- `clsx` (2.1.1) - Class name utility
- `tailwind-merge` (2.5.2) - Tailwind class merging

### Development Dependencies
- `typescript` (5.5.4)
- `tailwindcss` (3.4.9)
- `postcss` (8.4.41)
- `autoprefixer` (10.4.20)
- `eslint` (8.57.0)
- `eslint-config-next` (14.2.5)
- Various TypeScript type definitions

## Design System

### Colors
- **Mustard**: #ffdb58 (Primary)
- **Ochre**: #cc7722 (Secondary/Accent)
- **Dark**: #2a2517 (Background)
- Various shades available (50-900)

### Typography
- **Headings**: Lexend (font-heading)
- **Body**: DM Sans (font-body)

### Spacing & Layout
- Max width: 7xl (1280px)
- Responsive padding: px-4 sm:px-6 lg:px-8
- Consistent vertical spacing: py-20 for sections

## Business Information

**Greater Kailash Design Workshop**
- **Location**: Defence Colony, Delhi NCR
- **Experience**: 16+ years
- **Projects Completed**: 67+
- **Total Area**: 344,549 sq.ft
- **Specializations**: Landscape Architecture, Healthcare Architecture, Residential Design
- **Awards**: 4 industry awards

**Contact**
- Phone: +91-11-37333629
- Mobile: +91-8791243760
- Email: contact@greaterkailashd@hotmail.com

**Certifications**
- Council of Architecture: CA/53104/2012
- IGBC: Certified Professional (2022)
- IIID: Member (2018)
- IIA: Associate Member (2012)

## Customization

### Updating Content
All page content is in the respective page files (`app/*/page.tsx`). Update text, images, and data directly in these files.

### Changing Colors
Edit `tailwind.config.ts` to modify the color palette. The current mustard/ochre theme can be replaced with your preferred colors.

### Adding Pages
Create a new folder in `app/` with a `page.tsx` file. The route will be automatically generated.

### Modifying Components
UI components are in `components/ui/`. Layout components (navbar, footer) are in `components/`.

## Deployment

### Static Export (Recommended)
The site is configured for static export (`output: 'export'` in `next.config.js`).

Deploy the `out/` directory to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting service

### Vercel (Server-Side)
If you want to use server-side features, remove `output: 'export'` from `next.config.js` and deploy to Vercel.

## Performance

- All images should use Next.js Image component for optimization
- Static export ensures fast loading times
- Framer Motion animations are GPU-accelerated
- Tailwind CSS provides minimal CSS bundle size
- Font files are optimized via Google Fonts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

All rights reserved - Greater Kailash Design Workshop © 2025

## Support

For technical issues or questions about the website, contact the development team.

For business inquiries, contact Greater Kailash Design Workshop directly.
