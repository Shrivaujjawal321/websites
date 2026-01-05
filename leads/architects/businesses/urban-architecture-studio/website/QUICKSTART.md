# Quick Start Guide

## Urban Architecture Studio - Next.js Website

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\urban-architecture-studio\website"
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The site will be available at: **http://localhost:3000**

### Build

Create a production build:
```bash
npm run build
```

This generates a static export in the `out/` directory.

### Preview Production Build

After building, you can preview the production build:
```bash
npm start
```

## Project Structure

```
website/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # About page
│   ├── services/page.tsx  # Services page
│   ├── portfolio/page.tsx # Portfolio page
│   └── contact/page.tsx   # Contact page
│
├── components/            # React components
│   ├── Navbar.tsx        # Navigation bar
│   ├── Footer.tsx        # Footer component
│   └── ui/               # UI components
│       ├── vortex.tsx
│       ├── background-boxes.tsx
│       └── animated-grid-pattern.tsx
│
├── lib/                  # Utilities
│   └── utils.ts         # Helper functions
│
└── public/              # Static assets
```

## Key Features

### Design System

- **Color Scheme**: Eigengrau (sophisticated dark gray)
  - Primary: `#16161D`
  - Dark: `#0A0A0F`
  - Light: `#2E2E3A`

- **Typography**:
  - Headings: Montagu Slab
  - Body: Inter

### UI Components

1. **Vortex** - Dynamic particle animation (Hero section)
2. **Background Boxes** - Interactive grid pattern
3. **Animated Grid Pattern** - Dotted surface animation

### Pages

- **/** - Home with services, projects, stats
- **/about** - Company story and credentials
- **/services** - Service offerings and process
- **/portfolio** - Project showcase
- **/contact** - Contact form and information

## Customization

### Update Business Information

Edit the respective page files in `app/` directory:
- Contact info: `app/contact/page.tsx`
- Company details: `app/about/page.tsx`
- Services: `app/services/page.tsx`

### Modify Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  eigengrau: {
    primary: '#16161D',
    // ... modify colors here
  },
}
```

### Change Fonts

Update `app/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont...');
```

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

1. Build the project: `npm run build`
2. Drag the `out/` folder to Netlify

### Other Hosts

Upload the `out/` directory to any static hosting service.

## Troubleshooting

### Port Already in Use

If port 3000 is busy, specify a different port:
```bash
npm run dev -- -p 3001
```

### Build Errors

Clear cache and rebuild:
```bash
rm -rf .next out node_modules
npm install
npm run build
```

### TypeScript Errors

Check TypeScript configuration:
```bash
npx tsc --noEmit
```

## Support

For issues or questions:
- Review `README.md` for detailed documentation
- Check `IMPLEMENTATION_REPORT.md` for technical details
- Contact: contact@urbanarchitectu@yahoo.com

## License

© 2025 Urban Architecture Studio. All rights reserved.
