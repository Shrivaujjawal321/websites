# Defence Colony Design Workshop - Setup Guide

## Quick Start

This Next.js 14 application is ready to use. Follow these steps to get started:

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js & React Three Fiber
- Lucide React Icons
- And all other dependencies

### 2. Run Development Server

```bash
npm run dev
```

The site will be available at [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
```

This creates a static export in the `/out` directory ready for deployment.

## Project Features

### Pages Created
- ✅ **Homepage** (/) - Canvas Reveal hero with animated dots
- ✅ **About** (/about) - Background Paths animation
- ✅ **Services** (/services) - Detailed service offerings
- ✅ **Portfolio** (/portfolio) - Animated Grid Pattern background
- ✅ **Contact** (/contact) - Contact form and information

### UI Components
- ✅ Canvas Reveal Effect (Three.js shader animation)
- ✅ Background Paths (SVG path animations)
- ✅ Animated Grid Pattern (Dynamic grid with transitions)
- ✅ Button Component (shadcn/ui style)
- ✅ Navbar (Responsive with mobile menu)
- ✅ Footer (Comprehensive site footer)

### Design System
- **Primary Color**: #e8734a (Sunset Orange)
- **Secondary Color**: #f5b895 (Apricot)
- **Dark Color**: #2d2926
- **Heading Font**: Archivo
- **Body Font**: Open Sans

## Customization

### Update Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    DEFAULT: "#e8734a", // Change this
    foreground: "#ffffff",
  },
  // ... more colors
}
```

### Update Content

Content is embedded in page files:
- Homepage: `app/page.tsx`
- About: `app/about/page.tsx`
- Services: `app/services/page.tsx`
- Portfolio: `app/portfolio/page.tsx`
- Contact: `app/contact/page.tsx`

### Update Contact Information

Edit `components/footer.tsx` and `app/contact/page.tsx`

## Deployment

### Static Hosting (Recommended)

The site is configured for static export. Deploy the `/out` folder to:

- **Netlify**: Drag and drop the `/out` folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Copy `/out` to your gh-pages branch
- **AWS S3**: Upload `/out` contents to S3 bucket
- **Any static host**: FTP the `/out` folder

### Build Command

```bash
npm run build
```

### Output Directory

```
out/
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Static HTML export
- Optimized animations (60fps cap)
- Lazy loading of components
- Responsive images (when added)
- Minified CSS and JS

## Accessibility

- WCAG AA compliant
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus states
- Screen reader friendly

## Troubleshooting

### Issue: Dependencies won't install

**Solution**: Make sure you have Node.js 18+ installed

```bash
node --version
```

### Issue: Build fails

**Solution**: Clear Next.js cache and rebuild

```bash
rm -rf .next
npm run build
```

### Issue: Canvas animations not working

**Solution**: Make sure Three.js and React Three Fiber installed correctly

```bash
npm install three @react-three/fiber
```

## Development Tips

### Hot Reload
The development server supports hot module replacement. Changes to files will automatically refresh the browser.

### TypeScript
The project uses TypeScript for type safety. VS Code will provide autocomplete and error checking.

### Tailwind IntelliSense
Install the "Tailwind CSS IntelliSense" VS Code extension for class name autocomplete.

### Prettier (Optional)
Add Prettier for code formatting:

```bash
npm install -D prettier prettier-plugin-tailwindcss
```

## File Structure Reference

```
website/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout (fonts, navbar, footer)
│   ├── page.tsx           # Homepage
│   ├── globals.css        # Global styles
│   ├── about/
│   ├── services/
│   ├── portfolio/
│   └── contact/
├── components/
│   ├── navbar.tsx         # Site navigation
│   ├── footer.tsx         # Site footer
│   └── ui/                # Reusable UI components
├── lib/
│   └── utils.ts           # Utility functions
├── public/                # Static assets
├── package.json           # Dependencies
├── next.config.js         # Next.js config (static export)
├── tsconfig.json          # TypeScript config
└── tailwind.config.ts     # Tailwind config
```

## Support & Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber Documentation](https://docs.pmnd.rs/react-three-fiber)

## License

Copyright © 2024 Defence Colony Design Workshop. All rights reserved.

---

**Ready to Go!** Run `npm install` and `npm run dev` to start development.
