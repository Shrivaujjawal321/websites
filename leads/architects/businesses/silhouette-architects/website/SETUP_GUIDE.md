# Quick Setup Guide - Silhouette Architects Website

## Prerequisites

Before you begin, ensure you have installed:
- **Node.js** version 18.0.0 or higher
- **npm** (comes with Node.js) or **yarn**

Check your versions:
```bash
node --version
npm --version
```

## Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\silhouette-architects\website"
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- Next.js 14.2.5
- React 18.3.1
- TypeScript 5.5.3
- Tailwind CSS 3.4.6
- Framer Motion 11.3.8
- And all other dependencies

**Installation time**: Approximately 2-3 minutes depending on your internet connection.

### Step 3: Start Development Server

```bash
npm run dev
```

The development server will start at: **http://localhost:3000**

You should see:
```
✓ Ready in 2.5s
○ Local: http://localhost:3000
```

### Step 4: Open in Browser

Navigate to **http://localhost:3000** in your web browser.

You should see the Silhouette Architects homepage with the animated Background Paths component.

## Available Commands

### Development
```bash
npm run dev
```
Starts the development server with hot reload.

### Build
```bash
npm run build
```
Creates an optimized production build in the `out` folder.

### Start Production Server
```bash
npm start
```
Runs the production build (after `npm run build`).

### Lint
```bash
npm run lint
```
Checks code for issues using ESLint.

## Verifying Installation

After starting the dev server, check:

1. **Home Page** (http://localhost:3000)
   - Background Paths animation should be visible
   - Navigation menu should work
   - All sections should load

2. **About Page** (http://localhost:3000/about)
   - Team section with Animated Tooltips
   - Hover over team members to see tooltips

3. **Services Page** (http://localhost:3000/services)
   - Background Boxes animation in hero section
   - Hover over boxes to see color changes

4. **Portfolio Page** (http://localhost:3000/portfolio)
   - Project cards with images
   - Hover effects on cards

5. **Contact Page** (http://localhost:3000/contact)
   - Contact form functionality
   - Form validation

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:
```bash
npm run dev -- -p 3001
```
This will start the server on port 3001.

### Module Not Found Errors

If you see module errors:
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Clear Next.js Cache

If you encounter build issues:
```bash
rm -rf .next
npm run dev
```

### TypeScript Errors

If you see TypeScript errors, ensure you have the latest version:
```bash
npm install typescript@latest
```

## Project Structure Overview

```
website/
├── app/                # Next.js App Router pages
│   ├── layout.tsx     # Root layout
│   ├── page.tsx       # Home page
│   ├── about/         # About page
│   ├── services/      # Services page
│   ├── portfolio/     # Portfolio page
│   └── contact/       # Contact page
├── components/         # React components
│   ├── Navbar.tsx     # Navigation
│   ├── Footer.tsx     # Footer
│   └── ui/            # UI components
├── lib/               # Utilities
├── public/            # Static assets
└── Configuration files
```

## Development Tips

### Hot Reload
Changes to code will automatically refresh the browser. You don't need to restart the server.

### TypeScript Support
The project is fully typed. Your IDE should provide autocomplete and type checking.

### Tailwind CSS
Classes are configured with the Prussian Blue theme. Use the primary color classes:
- `bg-primary`
- `text-primary`
- `border-primary`

### Fonts
Rufina and Archivo are loaded automatically. Use:
- `font-heading` for Rufina
- `font-body` for Archivo

## Building for Production

### Step 1: Build
```bash
npm run build
```

### Step 2: Test Build
```bash
npm start
```

### Step 3: Deploy
The `out` folder contains all static files ready for deployment.

## Deployment Options

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Netlify
1. Drag and drop `out` folder to Netlify
2. Or connect GitHub repository

### GitHub Pages
```bash
npm run build
# Upload contents of 'out' folder to gh-pages branch
```

## Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review PROJECT_SUMMARY.md for architecture details
3. Contact the development team

## Next Steps

1. **Customize Content**: Update text and images in page files
2. **Add Images**: Place images in the `public` folder
3. **Configure SEO**: Update metadata in `app/layout.tsx`
4. **Test Responsiveness**: Check on different devices
5. **Deploy**: Choose a hosting platform and deploy

## Environment Variables (Optional)

Create a `.env.local` file for environment-specific settings:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_CONTACT_EMAIL=info@silhouettearchi.com
```

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

**Happy Developing!** 🚀

The website is ready to use. Just run `npm install` and `npm run dev` to get started.
