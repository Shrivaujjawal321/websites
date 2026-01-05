# Setup Guide - Creative Construction Consultants Website

## Quick Start

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Add Images**

   Place the following images in `public/images/`:
   - `project-1.jpg` - Modern Residential Complex
   - `project-2.jpg` - Educational Institution Campus
   - `project-3.jpg` - Heritage Building Restoration
   - `project-4.jpg` - Urban Park Development
   - `project-5.jpg` - Commercial Office Building
   - `project-6.jpg` - Luxury Villa

   **Image Sources:**
   - Unsplash: https://unsplash.com/s/photos/architecture
   - Pexels: https://www.pexels.com/search/architecture/

   **Recommended Dimensions:**
   - Portfolio images: 1200x900px (4:3 ratio)
   - Optimize images before upload (use TinyPNG or similar)

3. **Run Development Server**
   ```bash
   npm run dev
   ```

   Open http://localhost:3000 in your browser.

4. **Build for Production**
   ```bash
   npm run build
   ```

   The static site will be in the `out/` directory.

## Configuration

### Update Contact Information

Edit the following files to update contact details:

1. **Footer** (`components/footer.tsx`):
   - Phone numbers
   - Email addresses
   - Social media links
   - Office address

2. **Contact Page** (`app/contact/page.tsx`):
   - Contact form submission endpoint
   - Business hours
   - Location details

3. **Metadata** (`app/layout.tsx`):
   - Site title
   - SEO descriptions
   - Schema.org structured data

### Customize Colors

The design uses CHARCOAL + CORAL theme. To modify:

**File**: `tailwind.config.ts`

```typescript
colors: {
  charcoal: {
    950: '#1a1a1a',  // Darkest
    900: '#3d3d3d',
    // ... adjust as needed
  },
  coral: {
    500: '#ff4d67',  // Primary coral
    600: '#ff2549',
    // ... adjust as needed
  }
}
```

### Modify Typography

**File**: `app/globals.css`

Current fonts:
- Headings: Cardo (serif)
- Body: Fira Sans (sans-serif)

To change fonts, update the Google Fonts import and Tailwind config.

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Deploy (automatic configuration)

### Netlify

1. Build command: `npm run build`
2. Publish directory: `out`
3. Deploy

### Other Platforms

The site exports to static HTML/CSS/JS, so it works on any static host:
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Cloudflare Pages

## Development Tips

### Adding New Pages

1. Create folder in `app/` directory (e.g., `app/blog/`)
2. Add `page.tsx` file
3. Update navigation in `components/navbar.tsx`
4. Update footer links in `components/footer.tsx`

### Adding New Components

1. Create component in `components/` directory
2. Import and use in pages
3. Follow existing naming conventions

### Updating Portfolio Projects

Edit `app/portfolio/page.tsx`:

```typescript
const projects = [
  {
    title: "Project Name",
    category: "Residential",
    location: "Location",
    year: "2024",
    area: "5,500 sq.ft",
    image: "/images/project-x.jpg",
    description: "Description..."
  },
  // Add more projects
];
```

## Troubleshooting

### Build Errors

**Issue**: Module not found
```bash
npm install
```

**Issue**: Image optimization error
- Ensure `images.unoptimized: true` in `next.config.js`
- This is required for static export

### Style Issues

**Issue**: Tailwind classes not working
```bash
npm run dev
# Restart development server
```

**Issue**: Fonts not loading
- Check Google Fonts import in `app/globals.css`
- Verify internet connection during development

### Animation Issues

**Issue**: Framer Motion not animating
- Check that component is client component (`"use client"`)
- Verify `framer-motion` is installed

## Performance Optimization

### Image Optimization

1. Compress images before upload (TinyPNG, ImageOptim)
2. Use appropriate dimensions (don't upload 4K images)
3. Consider WebP format for better compression

### Bundle Size

Check bundle size:
```bash
npm run build
# View output size statistics
```

### Lighthouse Scores

Target scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

## Support

For technical issues:
1. Check this guide
2. Review Next.js documentation: https://nextjs.org/docs
3. Review Tailwind CSS documentation: https://tailwindcss.com/docs

For project-specific questions:
- Email: contact@creativeconstru@yahoo.com
- Phone: +91-9850346433

---

Last Updated: 2024
