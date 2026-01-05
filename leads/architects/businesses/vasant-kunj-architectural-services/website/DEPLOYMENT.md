# Deployment Guide

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## Installation

```bash
# Install dependencies
npm install
```

## Development

```bash
# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the site.

## Build for Production

```bash
# Create production build
npm run build
```

This will generate a static export in the `out` directory.

## Project Structure

```
vasant-kunj-architectural-services/
├── app/                      # Next.js 14 App Router
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Home page
│   ├── about/               # About page
│   ├── services/            # Services page
│   ├── portfolio/           # Portfolio page
│   ├── contact/             # Contact page
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── navbar.tsx           # Navigation component
│   ├── footer.tsx           # Footer component
│   └── ui/                  # UI components
│       ├── background-paths.tsx
│       ├── pulse-beams.tsx
│       ├── animated-tooltip.tsx
│       └── button.tsx
├── lib/                     # Utility functions
│   └── utils.ts
├── public/                  # Static assets
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies

```

## Features

- **Next.js 14** with App Router and TypeScript
- **Tailwind CSS** with custom Steel Teal theme
- **Framer Motion** for smooth animations
- **Advanced UI Components**:
  - Background Paths (animated SVG backgrounds)
  - Pulse Beams (connection animations)
  - Animated Tooltips (team member cards)
- **Custom Fonts**: Spectral (headings) and Assistant (body)
- **Fully Responsive** design
- **Static Export** ready for hosting

## Color Scheme

- **Primary (Steel Teal)**: #5F8A8B
- **Dark Teal**: #3E5F60
- **Light Teal**: #8CB4B5

## Typography

- **Headings**: Spectral (serif)
- **Body**: Assistant (sans-serif)

## Pages

1. **Home** - Hero with Background Paths, stats, services, featured projects, team section with Pulse Beams
2. **About** - Company story, mission/vision, core values, timeline, team profiles
3. **Services** - Detailed service listings with features and images
4. **Portfolio** - Filterable project gallery with categories
5. **Contact** - Contact form, office information, map placeholder

## Deployment Options

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `out`

### Static Hosting

After running `npm run build`, upload the `out` directory to any static hosting service:
- GitHub Pages
- AWS S3
- Cloudflare Pages
- Firebase Hosting

## Environment Variables

Currently, no environment variables are required. If you add API integrations (e.g., for the contact form), create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=your_api_url
```

## Customization

### Colors

Edit `tailwind.config.ts` to change the Steel Teal color scheme.

### Fonts

Modify font imports in `app/layout.tsx` to use different Google Fonts.

### Content

Update page content in the respective files in the `app/` directory.

## Support

For issues or questions, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
