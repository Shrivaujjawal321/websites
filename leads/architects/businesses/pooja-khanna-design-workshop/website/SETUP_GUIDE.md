# Setup Guide - Pooja Khanna Design Workshop Website

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for version control)

## Quick Start

### 1. Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

This will install all required packages:
- next (14.2.0)
- react & react-dom (18.2.0)
- framer-motion (11.0.0)
- lucide-react (0.344.0)
- tailwindcss (3.4.0)
- typescript (5.3.0)
- And other dependencies

### 2. Run Development Server

```bash
npm run dev
```

The website will be available at [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
```

The static site will be generated in the `/out` directory, ready for deployment.

## Project Structure Explained

```
website/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx               # Root layout (fonts, navigation, footer)
│   ├── globals.css              # Global styles and Tailwind imports
│   ├── page.tsx                 # Home page
│   ├── about/page.tsx           # About page
│   ├── services/page.tsx        # Services page
│   ├── portfolio/page.tsx       # Portfolio page with filtering
│   └── contact/page.tsx         # Contact page with form
│
├── components/
│   ├── Navbar.tsx               # Responsive navigation with mobile menu
│   ├── Footer.tsx               # Site footer with links and contact info
│   └── ui/
│       ├── background-boxes.tsx      # Hero background animation
│       ├── animated-tooltip.tsx      # Team member hover effect
│       └── animated-grid-pattern.tsx # Dotted background pattern
│
├── lib/
│   └── utils.ts                 # Utility functions (cn for class merging)
│
├── public/
│   └── assets/
│       └── images/              # Project images (add your images here)
│
├── Configuration Files
│   ├── next.config.js           # Next.js configuration
│   ├── tailwind.config.ts       # Tailwind + Viridian Green theme
│   ├── tsconfig.json            # TypeScript configuration
│   ├── package.json             # Dependencies and scripts
│   ├── postcss.config.js        # PostCSS for Tailwind
│   ├── .eslintrc.json           # ESLint configuration
│   └── .gitignore               # Git ignore rules
│
└── Documentation
    ├── README.md                # Project overview
    ├── DEPLOYMENT.md            # Deployment instructions
    ├── PROJECT_SUMMARY.md       # Detailed project summary
    └── SETUP_GUIDE.md           # This file
```

## Key Files to Understand

### 1. `tailwind.config.ts`
Defines the Viridian Green color palette and custom fonts:
- Primary: #40826D (viridian-500)
- Secondary: #2A5A4C (viridian-700)
- Accent: #7DBDA8 (viridian-300)
- Font Heading: Marcellus
- Font Body: Mulish

### 2. `next.config.js`
Configured for static export:
```javascript
output: 'export'  // Generates static HTML/CSS/JS
```

### 3. `app/layout.tsx`
Root layout that wraps all pages with:
- Google Fonts (Marcellus, Mulish)
- Navbar component
- Footer component
- Global styles

## Customization Guide

### Adding New Pages

1. Create a new folder in `/app/`:
   ```bash
   mkdir app/new-page
   ```

2. Add `page.tsx`:
   ```tsx
   export default function NewPage() {
     return <div>Your content</div>
   }
   ```

3. Update navigation in `components/Navbar.tsx`

### Changing Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  viridian: {
    500: '#YourColor',  // Change primary color
    // ... other shades
  }
}
```

### Adding Images

1. Place images in `public/assets/images/`
2. Reference in code: `/assets/images/your-image.png`
3. For Next.js Image component:
   ```tsx
   <Image src="/assets/images/your-image.png" alt="Description" />
   ```

### Modifying Animations

Animations use Framer Motion. Example:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Your content
</motion.div>
```

## Available Scripts

```bash
npm run dev       # Start development server (port 3000)
npm run build     # Build for production (outputs to /out)
npm run start     # Start production server (after build)
npm run lint      # Run ESLint to check code quality
```

## Environment Variables (Optional)

Create `.env.local` for environment-specific settings:

```env
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_CONTACT_EMAIL=info@poojakhannadesi.com
```

Access in code:
```typescript
process.env.NEXT_PUBLIC_SITE_URL
```

## Troubleshooting

### Port Already in Use

If port 3000 is busy, specify a different port:
```bash
npm run dev -- -p 3001
```

### Build Errors

1. Clear Next.js cache:
   ```bash
   rm -rf .next
   ```

2. Delete and reinstall dependencies:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### TypeScript Errors

Check `tsconfig.json` and ensure all imports are correct. Run:
```bash
npx tsc --noEmit
```

### Styling Issues

Ensure Tailwind is processing correctly:
1. Check `tailwind.config.ts` includes all content paths
2. Verify `globals.css` has Tailwind directives
3. Clear browser cache

## IDE Setup (Recommended)

### VS Code Extensions
- ESLint
- Tailwind CSS IntelliSense
- Prettier
- TypeScript and JavaScript Language Features

### Settings (`.vscode/settings.json`)
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "tailwindCSS.experimental.classRegex": [
    ["cn\\(([^)]*)\\)", "'([^']*)'"]
  ]
}
```

## Performance Tips

1. **Image Optimization**
   - Use WebP format
   - Compress images before adding to `/public`
   - Use Next.js Image component when possible

2. **Code Splitting**
   - Already handled by Next.js
   - Use dynamic imports for heavy components

3. **Font Loading**
   - Google Fonts are preloaded in layout.tsx
   - Font files are automatically optimized

## Deployment Checklist

Before deploying:

- [ ] Test all pages locally
- [ ] Run `npm run build` successfully
- [ ] Check responsive design (mobile, tablet, desktop)
- [ ] Test all links and navigation
- [ ] Verify contact form works
- [ ] Review content for typos
- [ ] Optimize images
- [ ] Test in different browsers
- [ ] Check console for errors

## Getting Help

- **Next.js Documentation**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/
- **TypeScript**: https://www.typescriptlang.org/docs

## Next Steps

1. Add real project images to `/public/assets/images/`
2. Update contact form to send emails (integrate with service like FormSpree or EmailJS)
3. Add Google Analytics
4. Set up custom domain
5. Enable SSL certificate
6. Submit to search engines

## Support

For issues specific to this project, check:
1. `README.md` - Project overview
2. `DEPLOYMENT.md` - Deployment instructions
3. `PROJECT_SUMMARY.md` - Detailed features and implementation

---

Happy coding! 🚀
