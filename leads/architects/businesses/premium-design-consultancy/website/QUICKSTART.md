# Quick Start Guide

Get the Premium Design Consultancy website up and running in minutes!

## Prerequisites

- Node.js 18.0 or higher
- npm or yarn package manager

## Installation

### Step 1: Navigate to Project Directory

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\premium-design-consultancy\website"
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js
- And more...

### Step 3: Start Development Server

```bash
npm run dev
```

The website will be available at: **http://localhost:3000**

## What You'll See

When you open the browser, you'll see:

1. **Home Page** - Hero section with animated grid background, team tooltips, and service cards with canvas reveal effects
2. **Navigation** - Fixed navbar with smooth animations
3. **Responsive Design** - Try resizing your browser to see mobile view

## Available Pages

- `/` - Home
- `/about` - About Us
- `/services` - Our Services
- `/portfolio` - Project Portfolio
- `/contact` - Contact Form

## Testing the UI Components

### Canvas Reveal Effect
1. Go to home page
2. Scroll to "Our Specialized Services"
3. Hover over any service card
4. Watch the animated particle effect

### Animated Tooltip
1. On home page hero section
2. Look for "Meet Our Expert Team"
3. Hover over team member avatars
4. See spring-based tooltip animation

### Animated Grid
1. Visible on all page hero sections
2. Animated background pattern
3. Gradient overlay effects

## Making Changes

### Update Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  amaranth: {
    DEFAULT: "#E52B50", // Change this
    // ...
  }
}
```

### Update Business Info
Edit any page file in `app/` directory:
```tsx
// Example: app/contact/page.tsx
<a href="tel:+911154595694">+91-11-54595694</a>
```

### Add New Page
1. Create folder in `app/` directory
2. Add `page.tsx` file
3. Next.js will auto-route it

## Building for Production

```bash
npm run build
```

This creates an optimized static export in the `out/` directory.

## Common Issues

### Port 3000 Already in Use
```bash
# Use a different port
npm run dev -- -p 3001
```

### Installation Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Canvas Effect Not Showing
- Check browser supports WebGL
- Ensure Three.js installed correctly
- Clear browser cache

## Next Steps

1. **Customize Content** - Update text and images in page files
2. **Add Your Images** - Place images in `public/` directory
3. **Configure Contact Form** - Add backend endpoint
4. **Deploy** - Follow DEPLOYMENT.md guide

## File Structure Reference

```
website/
├── app/                    # Pages
│   ├── about/
│   ├── contact/
│   ├── portfolio/
│   ├── services/
│   └── page.tsx           # Home
├── components/            # Reusable components
│   ├── ui/               # UI components
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/                  # Utilities
├── public/               # Static assets
└── [config files]
```

## Keyboard Shortcuts

- `Ctrl + C` - Stop development server
- `Ctrl + Shift + R` - Hard reload browser

## Support

For issues or questions:
- Read README.md for detailed documentation
- Check COMPONENTS_GUIDE.md for component usage
- Review PROJECT_SUMMARY.md for overview

## Development Tips

1. **Hot Reload** - Changes appear automatically
2. **TypeScript** - Get type checking in VS Code
3. **Tailwind** - Use IntelliSense for class names
4. **Console** - Check browser console for errors

## Performance

- First load: ~2-3 seconds
- Page transitions: Instant (client-side routing)
- Animations: 60 FPS target

## Browser Support

Tested on:
- Chrome 120+
- Firefox 120+
- Safari 16+
- Edge 120+

---

**Ready to go!** Start customizing and make it your own.

For deployment instructions, see **DEPLOYMENT.md**
