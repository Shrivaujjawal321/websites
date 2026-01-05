# Quick Start Guide

## Installation

Navigate to the website directory and install dependencies:

```bash
cd website
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Build for Production

Generate static site:

```bash
npm run build
```

The static site will be in the `out` directory, ready to deploy to any static hosting service.

## Project Structure

```
website/
├── app/              # Next.js App Router pages
│   ├── page.tsx      # Home (with Vortex hero)
│   ├── about/        # About page
│   ├── services/     # Services (with Background Boxes)
│   ├── portfolio/    # Portfolio (with Grid Pattern)
│   └── contact/      # Contact form
├── components/
│   ├── ui/           # Advanced UI components
│   ├── navbar.tsx    # Navigation
│   └── footer.tsx    # Footer
└── lib/              # Utilities
```

## Features

- Vortex animated hero section
- Background Boxes interactive grid
- Animated Grid Pattern effect
- Responsive navigation
- Contact form with validation
- Portfolio showcase
- Services detailed pages

## Customization

### Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  lavender: { /* ... */ },
  violet: { /* ... */ },
}
```

### Typography

Edit `app/layout.tsx` to change fonts.

### Content

Update page content in respective `page.tsx` files in the `app` directory.

## Deployment

The site is configured for static export and can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply upload the contents of the `out` directory after building.

## Support

For issues or questions, refer to:
- README.md - Comprehensive documentation
- IMPLEMENTATION_SUMMARY.md - Technical details
- Next.js documentation - https://nextjs.org/docs
