# Quick Setup Guide - Vaastu Architects Website

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** 9.x or higher (comes with Node.js)
- **Git** (optional, for version control)

Check your versions:
```bash
node --version
npm --version
```

## Installation Steps

### 1. Navigate to the project directory
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\vaastu-architects\website"
```

### 2. Install dependencies
```bash
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Simplex Noise
- Lucide React
- And all other required packages

### 3. Run the development server
```bash
npm run dev
```

### 4. Open your browser
Navigate to [http://localhost:3000](http://localhost:3000)

You should see the Vaastu Architects homepage with the Vortex animation!

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server on http://localhost:3000 with hot reload.

### Build
```bash
npm run build
```
Creates an optimized production build in the `out` folder.

### Start Production Server
```bash
npm start
```
Note: This won't work with static export. Use `npm run build` and serve the `out` folder instead.

### Lint
```bash
npm run lint
```
Runs ESLint to check code quality.

## Project Structure Overview

```
website/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page (/)
│   ├── about/page.tsx     # About page (/about)
│   ├── services/page.tsx  # Services page (/services)
│   ├── portfolio/page.tsx # Portfolio page (/portfolio)
│   ├── contact/page.tsx   # Contact page (/contact)
│   ├── layout.tsx         # Root layout with Navbar/Footer
│   └── globals.css        # Global styles
│
├── components/             # Reusable components
│   ├── Navbar.tsx         # Navigation component
│   ├── Footer.tsx         # Footer component
│   └── ui/                # UI library components
│       ├── background-boxes.tsx
│       ├── vortex.tsx
│       └── pulse-beams.tsx
│
├── lib/                   # Utilities
│   └── utils.ts          # Helper functions (cn)
│
├── public/               # Static assets (empty - using CDN images)
│
└── Configuration files
    ├── next.config.js    # Next.js configuration
    ├── tailwind.config.ts # Tailwind CSS theme
    ├── tsconfig.json     # TypeScript configuration
    └── package.json      # Dependencies and scripts
```

## Making Changes

### Modify Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  falu: {
    // Modify these hex values
    800: '#801818',  // Primary
    900: '#5A1010',  // Dark
    // ...
  }
}
```

### Modify Typography
Edit `tailwind.config.ts`:
```typescript
fontFamily: {
  heading: ['Your Font', 'serif'],
  body: ['Your Font', 'sans-serif'],
}
```

Update Google Fonts in `app/layout.tsx`.

### Add New Pages
1. Create folder in `app/`: e.g., `app/blog/`
2. Add `page.tsx` inside: `app/blog/page.tsx`
3. The route is automatically available at `/blog`

### Modify UI Components
- Background Boxes: `components/ui/background-boxes.tsx`
- Vortex: `components/ui/vortex.tsx`
- Pulse Beams: `components/ui/pulse-beams.tsx`

## Common Issues & Solutions

### Issue: `npm install` fails
**Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again.

### Issue: Port 3000 already in use
**Solution**:
```bash
# Use a different port
PORT=3001 npm run dev
```

### Issue: TypeScript errors
**Solution**:
```bash
# Check TypeScript errors
npx tsc --noEmit
```

### Issue: Build fails
**Solution**:
1. Clear `.next` folder
2. Run `npm run build` again

### Issue: Images not loading
**Solution**: Check internet connection (images are from Unsplash CDN).

## Environment Setup (Optional)

Create `.env.local` for environment variables:
```env
# Example (currently not used)
NEXT_PUBLIC_API_URL=your-api-url
```

## Browser Support

The website supports:
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Code Style

This project uses:
- **ESLint**: For code linting
- **Prettier**: Recommended (configure in your IDE)
- **TypeScript**: Strict mode enabled

## Testing Locally

### Test responsive design:
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different screen sizes

### Test performance:
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Run audit

## Need Help?

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

### Contact
For issues with this specific project, refer to the project documentation or contact the development team.

## Next Steps

1. **Customize Content**: Update text, images, and contact information
2. **Add Real Images**: Replace Unsplash URLs with actual project photos
3. **Set Up Analytics**: Add Google Analytics or similar
4. **Configure Form Backend**: Connect contact form to email service
5. **Deploy**: Follow DEPLOYMENT.md guide

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Check TypeScript
npx tsc --noEmit

# Clear cache
rm -rf .next node_modules package-lock.json
npm install
```

---

**Ready to build?** Run `npm run dev` and start coding! 🚀
