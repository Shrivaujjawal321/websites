# Vaastu Design Studio - Modern Next.js Website

A stunning, modern website for Vaastu Design Studio built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Modern Design**: Unique Mulberry color scheme (purple-red #C54B8C) with DM Serif Display and DM Sans fonts
- **Animated UI Components**:
  - Background Boxes with interactive hover effects
  - Animated Tooltips for team members
  - Gradient Mesh background patterns
- **Fully Responsive**: Mobile-first design that works on all devices
- **Static Export Ready**: Configured with `output: 'export'` for static site generation
- **Type-Safe**: Built with TypeScript for reliability
- **Smooth Animations**: Powered by Framer Motion

## Pages

1. **Home** - Hero section with Background Boxes, featured projects, and services
2. **About** - Company story, values, team with animated tooltips
3. **Services** - Detailed service offerings with process timeline
4. **Portfolio** - Filterable project gallery with 9+ projects
5. **Contact** - Contact form, office hours, and location map

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: DM Serif Display, DM Sans (Google Fonts)

## Color Scheme

Mulberry Purple-Red Theme:
- Primary: `#C54B8C`
- Dark: `#8E3666`
- Light: `#D97AAD`
- Full palette available in `tailwind.config.ts`

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

Build the static website:
```bash
npm run build
```

The static files will be generated in the `out` directory.

### Deployment

This site is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply upload the contents of the `out` directory after building.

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
│   │   ├── animated-grid.tsx
│   │   ├── animated-tooltip.tsx
│   │   └── background-boxes.tsx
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

## Customization

### Updating Business Information

Edit contact details in:
- `components/Footer.tsx`
- `app/contact/page.tsx`

### Changing Colors

Modify the color scheme in `tailwind.config.ts`:
```typescript
colors: {
  mulberry: {
    DEFAULT: '#C54B8C',
    // ... customize as needed
  }
}
```

### Adding Images

Place images in the `public/` directory and reference them as:
```tsx
<img src="/your-image.jpg" alt="Description" />
```

## Performance

- Optimized for Core Web Vitals
- Lazy loading images
- Smooth animations with Framer Motion
- Minimal JavaScript bundle
- Static generation for fast page loads

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Vaastu Design Studio. All rights reserved.

## Contact

**Vaastu Design Studio**
- Location: Dwarka, Delhi NCR
- Phone: +91-11-94566481
- Email: info@vaastudesignstu.com

---

Built with passion using Next.js 14 and modern web technologies.
