# Manish Reddy Planning Consultants - Website

A modern, production-ready Next.js 14 website for Manish Reddy Planning Consultants, an architectural firm based in Greater Kailash, Delhi NCR.

## Design Philosophy

This website follows a unique design aesthetic:

- **Color Scheme**: Sienna/Brown Earth tones (#a0522d primary, #8b4513 saddle brown, #faf3eb light cream)
- **Typography**: Rokkitt for headings (bold, distinctive serif), Oxygen for body text (clean, readable sans-serif)
- **Components**: Modern, animated UI components including Canvas Reveal Effect, Background Paths, and Animated Tooltips

## Features

### Pages
- **Home**: Hero section with Canvas Reveal Effect service cards, featured projects, stats, and CTA
- **About**: Background Paths hero, company story, design philosophy, milestones, team with Animated Tooltips
- **Services**: Detailed service descriptions for Hospitality Design, Healthcare Architecture, and Educational Spaces
- **Portfolio**: Project showcase with 130+ completed projects across 346,272 sq.ft
- **Contact**: Contact form, business information, map, and FAQ section

### UI Components
- Canvas Reveal Effect (Three.js/React Three Fiber)
- Background Paths (animated SVG paths with Framer Motion)
- Animated Tooltip (interactive team member cards)
- Responsive navigation with mobile menu
- Footer with contact information and social links

### Technical Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom color palette
- **Animation**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Icons**: Lucide React
- **Export**: Static site generation (output: 'export')

## Business Information

- **Name**: Manish Reddy Planning Consultants
- **Location**: Greater Kailash, Delhi NCR, India
- **Experience**: 25 years
- **Projects**: 130+ completed
- **Team**: 12 professionals
- **Specialties**: Hospitality Design, Healthcare Architecture, Educational Spaces
- **Contact**:
  - Office: +91-11-85486490
  - Mobile: +91-8874436688
  - Email: info@manishreddyplan.com

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

This will create an optimized production build in the `out` directory.

### Preview Production Build

```bash
npm run start
```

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
│   │   ├── animated-tooltip.tsx
│   │   ├── background-paths.tsx
│   │   ├── button.tsx
│   │   └── canvas-reveal-effect.tsx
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

## Customization

### Colors
Edit `tailwind.config.ts` to modify the color palette:
- Primary colors (Sienna/Brown)
- Secondary colors
- Accent colors

### Typography
Fonts are loaded from Google Fonts in `app/layout.tsx`:
- Rokkitt (headings)
- Oxygen (body text)

### Content
Update content in each page file:
- Business information in Contact page
- Projects in Portfolio page
- Services in Services page
- Team members in About page

## Deployment

This project is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

The build output will be in the `out` directory.

## License

© 2025 Manish Reddy Planning Consultants. All rights reserved.
