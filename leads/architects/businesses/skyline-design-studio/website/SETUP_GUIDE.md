# Setup Guide - Skyline Design Studio Website

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: Version 18.17 or higher
- **npm**: Version 9.0 or higher (comes with Node.js)

You can verify your installations by running:
```bash
node --version
npm --version
```

## Installation Steps

### 1. Navigate to the Project Directory

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\skyline-design-studio\website"
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- next-themes
- react-icon-cloud

### 3. Run Development Server

```bash
npm run dev
```

The website will be available at:
```
http://localhost:3000
```

Open this URL in your browser to see the website.

### 4. Build for Production

To create a production-ready static export:

```bash
npm run build
```

This will:
1. Compile TypeScript
2. Build all pages
3. Optimize assets
4. Generate static HTML/CSS/JS files
5. Create an `/out` directory with the static site

### 5. Preview Production Build

After building, you can preview the production build:

```bash
npm start
```

**Note**: For static export, you'll need to serve the `/out` directory with a static file server.

## Project Structure

```
skyline-design-studio/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Homepage
│   ├── about/page.tsx         # About page
│   ├── services/page.tsx      # Services page
│   ├── portfolio/page.tsx     # Portfolio page
│   └── contact/page.tsx       # Contact page
├── components/                 # React components
│   ├── Navbar.tsx             # Navigation
│   ├── Footer.tsx             # Footer
│   └── ui/                    # UI components
│       ├── background-boxes.tsx
│       ├── pulse-beams.tsx
│       ├── icon-cloud.tsx
│       └── animated-tooltip.tsx
├── lib/                       # Utilities
│   └── utils.ts
├── public/                    # Static assets
├── node_modules/              # Dependencies (auto-generated)
├── out/                       # Production build (after build)
├── .next/                     # Next.js cache (auto-generated)
├── package.json               # Dependencies & scripts
├── tsconfig.json              # TypeScript config
├── tailwind.config.ts         # Tailwind config
├── next.config.js             # Next.js config
└── README.md                  # Documentation
```

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server at http://localhost:3000

### Build
```bash
npm run build
```
Creates an optimized production build in the `/out` directory

### Start (Production Preview)
```bash
npm start
```
Starts Next.js in production mode (for SSR, not needed for static export)

### Lint
```bash
npm run lint
```
Runs ESLint to check code quality

## Configuration Files

### next.config.js
Configures Next.js for static export:
```javascript
output: 'export'          // Enable static export
images: { unoptimized: true }  // Disable image optimization
```

### tailwind.config.ts
Custom Burnt Sienna color theme:
```typescript
colors: {
  primary: '#E97451',
  'primary-dark': '#B85638',
  'primary-light': '#F4A384',
  // ... more colors
}
```

### tsconfig.json
TypeScript configuration for Next.js

## Troubleshooting

### Issue: "Cannot find module 'next'"
**Solution**: Run `npm install` to install dependencies

### Issue: Port 3000 already in use
**Solution**:
- Stop other processes using port 3000, or
- Run on different port: `npm run dev -- -p 3001`

### Issue: Build errors with images
**Solution**: Ensure `next.config.js` has `images: { unoptimized: true }`

### Issue: Icon Cloud not working
**Solution**:
- Verify `next-themes` and `react-icon-cloud` are installed
- Check that ThemeProvider wraps the app in `layout.tsx`

### Issue: Fonts not loading
**Solution**:
- Clear `.next` cache: `rm -rf .next`
- Rebuild: `npm run build`

## Deployment

### Static Hosting (Recommended)

After building (`npm run build`), deploy the `/out` directory to:

1. **Netlify**
   ```bash
   # Drag & drop the /out folder to Netlify
   ```

2. **Vercel**
   ```bash
   vercel --prod
   ```

3. **GitHub Pages**
   - Push the `/out` folder to gh-pages branch
   - Enable GitHub Pages in repository settings

4. **AWS S3**
   - Upload `/out` folder contents to S3 bucket
   - Enable static website hosting

5. **Any CDN/Static Host**
   - Upload `/out` folder contents
   - Configure to serve index.html as default

## Environment Variables

This project doesn't require environment variables for basic functionality.

For future enhancements (analytics, forms, etc.), create a `.env.local` file:
```bash
NEXT_PUBLIC_ANALYTICS_ID=your-id-here
NEXT_PUBLIC_FORM_ENDPOINT=your-endpoint-here
```

## Development Tips

### Hot Reload
The dev server automatically reloads when you save files.

### Component Development
1. Create new components in `/components`
2. Import and use in pages
3. Follow existing naming conventions

### Styling
- Use Tailwind classes for styling
- Custom colors available: `bg-primary`, `text-primary-dark`, etc.
- Custom fonts: `font-heading`, `font-body`

### Adding Pages
1. Create folder in `/app`: e.g., `/app/blog`
2. Add `page.tsx` in that folder
3. Export default React component

## Performance Tips

1. **Images**: Use optimized images from Unsplash or compress locally
2. **Animations**: Keep Framer Motion animations simple
3. **Code Splitting**: Next.js handles this automatically
4. **Fonts**: Already optimized via next/font

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Getting Help

For issues:
1. Check this guide
2. Review error messages in terminal
3. Check browser console for errors
4. Verify all dependencies are installed
5. Try clearing cache and rebuilding

## Next Steps

After setup:
1. Customize content in page files
2. Update images in public folder
3. Modify colors in tailwind.config.ts
4. Add your own projects to portfolio
5. Update contact information
6. Build and deploy!

## License

All rights reserved © 2024 Skyline Design Studio
