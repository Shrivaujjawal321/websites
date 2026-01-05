# Matrix Architects - Setup Guide

## Quick Start

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Installation Steps

1. **Navigate to the project directory**
   ```bash
   cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\matrix-architects\website"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Visit [http://localhost:3000](http://localhost:3000)

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server on http://localhost:3000

### Production Build
```bash
npm run build
```
Creates an optimized production build in the `out/` directory

### Start Production Server
```bash
npm start
```
Runs the production server (requires build first)

### Lint Code
```bash
npm run lint
```
Checks code for errors and style issues

## Project Structure

```
matrix-architects/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/
│   ├── ui/                # Reusable UI components
│   ├── navbar.tsx         # Navigation
│   ├── footer.tsx         # Footer
│   └── theme-provider.tsx # Theme context
├── lib/
│   └── utils.ts           # Utility functions
├── public/                # Static assets
└── ...config files
```

## Key Features

### Custom UI Components

1. **Background Boxes** (Home page hero)
   - Interactive grid animation
   - Hover effects with color changes
   - Located: `components/ui/background-boxes.tsx`

2. **Pulse Beams** (About page)
   - Animated SVG paths
   - Gradient animations
   - Located: `components/ui/pulse-beams.tsx`

3. **Icon Cloud** (Services page)
   - 3D rotating icon cloud
   - Architecture tool icons
   - Located: `components/ui/interactive-icon-cloud.tsx`

### Pages

- **Home** (`/`) - Hero with Background Boxes, services, projects, CTA
- **About** (`/about`) - Pulse Beams hero, story, values, team
- **Services** (`/services`) - Icon Cloud, detailed service descriptions
- **Portfolio** (`/portfolio`) - Project showcase with categories
- **Contact** (`/contact`) - Contact form and information

## Customization

### Colors
Edit `tailwind.config.ts` to modify the platinum/silver color scheme:
```typescript
colors: {
  platinum: {
    DEFAULT: '#e5e4e2',
    // ... other shades
  },
  silver: {
    DEFAULT: '#c0c0c0',
    // ... other shades
  },
  dark: {
    DEFAULT: '#1a1a1a',
    // ... other shades
  },
}
```

### Typography
Fonts are defined in `tailwind.config.ts`:
- Headings: "Fjalla One"
- Body: "Average Sans"

To change fonts, modify the Google Fonts import in `app/globals.css`

### Content
Edit the page files in the `app/` directory to update content:
- Company information
- Services
- Projects
- Contact details

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Deploy to Other Platforms

**Netlify:**
- Build command: `npm run build`
- Publish directory: `out`

**GitHub Pages:**
- Build and push `out/` directory to gh-pages branch

**AWS S3:**
- Upload `out/` directory contents to S3 bucket
- Configure CloudFront for CDN

## Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or run on different port
npm run dev -- -p 3001
```

### Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Type errors
```bash
# Check TypeScript errors
npx tsc --noEmit
```

## Dependencies Overview

### Core
- next@^14.1.0 - React framework
- react@^18.2.0 - UI library
- react-dom@^18.2.0 - React DOM
- typescript@^5.3.3 - Type safety

### Styling
- tailwindcss@^3.4.1 - Utility CSS
- framer-motion@^11.0.3 - Animations
- lucide-react@^0.344.0 - Icons

### Utilities
- clsx@^2.1.0 - Class names
- tailwind-merge@^2.2.1 - Tailwind merger
- next-themes@^0.2.1 - Theme support
- react-icon-cloud@^4.1.4 - Icon cloud

## Environment Setup

No environment variables required for basic setup. The site works out of the box after `npm install`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. **Images**: Add real images to `/public` and use Next.js Image component
2. **Fonts**: Already optimized with Google Fonts preconnect
3. **Animations**: Respect user's reduced motion preferences (already implemented)
4. **Bundle Size**: Keep dependencies minimal

## Contact Form Integration

The contact form currently uses client-side state. To add backend integration:

1. **Email Service (e.g., SendGrid)**
   ```typescript
   // In app/contact/page.tsx
   const handleSubmit = async (e) => {
     e.preventDefault();
     await fetch('/api/contact', {
       method: 'POST',
       body: JSON.stringify(formData),
     });
   };
   ```

2. **Create API Route**
   ```typescript
   // app/api/contact/route.ts
   export async function POST(req: Request) {
     const data = await req.json();
     // Send email via SendGrid/etc
   }
   ```

## Support

For issues or questions:
- Check PROJECT_SUMMARY.md for detailed documentation
- Review Next.js 14 documentation
- Check Tailwind CSS documentation

## License

All rights reserved - Matrix Architects © 2025
