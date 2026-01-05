# Raj Verma Space Designers - Modern Next.js Website

A sophisticated, modern website built with Next.js 14, featuring advanced UI components and a unique Dark Slate Gray color scheme.

## Design Features

### Color Scheme
- **Primary**: Dark Slate Gray (#2F4F4F) - sophisticated dark teal-gray
- **Dark**: #1A2E2E - deep teal-gray for backgrounds
- **Light**: #5A8080 - light teal-gray accents
- **Background**: #0F1419 - deep charcoal
- **Foreground**: #F8F9FA - soft white

### Typography
- **Headings**: Domine (serif) - elegant and authoritative
- **Body**: Manrope (sans-serif) - clean and modern

### Advanced UI Components
This website showcases three custom UI components:

1. **Background Boxes** - Interactive grid animation on the hero section
2. **Background Paths** - Flowing SVG path animations
3. **Pulse Beams** - Animated gradient beams for visual interest

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build**: Static export configured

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
│   │   ├── background-paths.tsx
│   │   ├── pulse-beams.tsx
│   │   └── button.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Pages

### Home Page (`/`)
- Hero section with Background Boxes animation
- Services overview
- Stats section with Pulse Beams
- About preview
- Call-to-action section

### About Page (`/about`)
- Company story
- Credentials showcase
- Core values
- Team information

### Services Page (`/services`)
- Detailed service descriptions
- Commercial Spaces
- Heritage Conservation
- Sustainable Architecture
- Urban Planning
- Process workflow

### Portfolio Page (`/portfolio`)
- Filterable project gallery
- Category filters (All, Commercial, Residential, Heritage, Urban)
- Project statistics
- Interactive project cards

### Contact Page (`/contact`)
- Contact form
- Contact information
- Social media links
- Location map

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
# Create production build
npm run build
```

The static site will be generated in the `out/` directory.

### Production

```bash
# Start production server
npm start
```

## Business Information

- **Company**: Raj Verma Space Designers
- **Location**: Paschim Vihar, Delhi NCR
- **Phone**: +91-11-93794590
- **Email**: contact@rajvermaspacede@rediffmail.com
- **Experience**: 15 years
- **Projects**: 149+ completed
- **Team**: 3 professional members
- **Awards**: 40+

## Services

1. **Commercial Spaces** - Modern office complexes and retail spaces
2. **Heritage Conservation** - Historical building restoration
3. **Sustainable Architecture** - Eco-friendly building design
4. **Urban Planning** - Community and infrastructure development

## Features

- Fully responsive design
- Smooth animations with Framer Motion
- Advanced UI components
- Accessible color contrast (WCAG AA compliant)
- Static site generation for optimal performance
- SEO optimized
- Modern component architecture
- Type-safe with TypeScript

## Customization

### Colors
Edit `tailwind.config.ts` to modify the color scheme:

```typescript
colors: {
  primary: {
    DEFAULT: '#2F4F4F',
    dark: '#1A2E2E',
    light: '#5A8080',
  },
  background: '#0F1419',
  foreground: '#F8F9FA',
}
```

### Fonts
Google Fonts are loaded in `app/layout.tsx`:
- Domine (headings)
- Manrope (body text)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved © 2025 Raj Verma Space Designers

## Credits

Design and development following modern architectural design principles with a focus on:
- Bold, intentional aesthetics
- Distinctive visual identity
- Thoughtful user experience
- Accessible design patterns
