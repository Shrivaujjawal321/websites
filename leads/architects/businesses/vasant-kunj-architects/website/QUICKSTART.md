# Quick Start Guide

## Installation

Navigate to the project directory and install dependencies:

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\vasant-kunj-architects\website"
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

Create an optimized production build:

```bash
npm run build
```

This will generate static files in the `out/` directory.

## Preview Production Build

```bash
npm start
```

## Project Structure

```
website/
├── app/                    # Next.js pages
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # About page
│   ├── services/page.tsx  # Services page
│   ├── portfolio/page.tsx # Portfolio page
│   └── contact/page.tsx   # Contact page
├── components/            # React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ui/               # Premium UI components
├── public/images/        # Static images
└── lib/utils.ts          # Utilities
```

## Key Features

### Premium UI Components
1. **Vortex Effect** - Hero section particle animation
2. **Canvas Reveal** - Interactive service cards
3. **Animated Grid** - Background patterns

### Pages
- **Home** (/) - Hero with Vortex, services, projects
- **About** (/about) - Company story, credentials
- **Services** (/services) - Service details, process
- **Portfolio** (/portfolio) - Project showcase with filters
- **Contact** (/contact) - Contact form and info

## Color Theme

Coffee-inspired palette:
- Primary: `#6F4E37` (Rich Dark Brown)
- Dark: `#4A3424` (Deep Coffee)
- Light: `#9B7A5D` (Coffee Cream)

## Typography

- Headings: Bodoni Moda (serif)
- Body: Work Sans (sans-serif)

## Customization

### Update Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  coffee: {
    // Modify these values
  }
}
```

### Update Business Info
Edit components and pages to update:
- Company name
- Contact details
- Services
- Projects

## Deployment

The site is configured for static export. Deploy the `out/` folder to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## Support

For issues or questions, refer to:
- README.md - Full documentation
- IMPLEMENTATION_REPORT.md - Detailed implementation details
