# Quick Start Guide

## Installation

```bash
# Navigate to the project directory
cd website

# Install dependencies
npm install
```

## Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

## Build for Production

```bash
# Create production build
npm run build

# The static site will be generated in the /out directory
```

## Deploy

The site is configured for static export and can be deployed to:
- **Netlify**: Drag and drop the `/out` folder
- **Vercel**: Connect GitHub repository
- **GitHub Pages**: Copy `/out` contents to gh-pages branch
- **Any static hosting**: Upload `/out` folder contents

## Project Structure

```
website/
├── app/              # Next.js pages (App Router)
├── components/       # React components
├── lib/             # Utility functions
├── public/          # Static assets
└── out/             # Production build (after npm run build)
```

## Key Pages

- `/` - Home (Background Boxes component)
- `/about` - About page
- `/services` - Services (Animated Grid Pattern)
- `/portfolio` - Portfolio (Dotted Surface)
- `/contact` - Contact form

## Customization

### Colors
Edit `tailwind.config.ts` to change the sage/eucalyptus color palette.

### Fonts
Modify `app/layout.tsx` to change Unna and Poppins fonts.

### Content
Update page content in respective `app/*/page.tsx` files.

### Images
Replace Unsplash URLs with your own images.

## Dependencies

All required dependencies are in `package.json`. No additional installations needed beyond `npm install`.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Need Help?

Refer to:
- `README.md` for detailed information
- `IMPLEMENTATION_REPORT.md` for technical details
- Next.js documentation: https://nextjs.org/docs
