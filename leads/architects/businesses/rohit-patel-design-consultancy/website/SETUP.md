# Quick Setup Guide

## Prerequisites

Before you begin, ensure you have:
- Node.js 18.x or higher installed
- npm (comes with Node.js) or yarn
- A code editor (VS Code recommended)

## Installation Steps

### 1. Navigate to the project directory
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\rohit-patel-design-consultancy\website"
```

### 2. Install dependencies
```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- And other dependencies

### 3. Run the development server
```bash
npm run dev
```

The site will be available at: **http://localhost:3000**

### 4. View the site
Open your browser and navigate to:
- Home: http://localhost:3000
- About: http://localhost:3000/about
- Services: http://localhost:3000/services
- Portfolio: http://localhost:3000/portfolio
- Contact: http://localhost:3000/contact

## Development Commands

### Start development server
```bash
npm run dev
```
- Runs on http://localhost:3000
- Hot reload enabled
- Shows TypeScript errors in console

### Build for production
```bash
npm run build
```
- Creates optimized production build
- Outputs to `out/` directory
- Static HTML files generated

### Start production server (after build)
```bash
npm start
```
- Serves the production build
- For testing before deployment

### Lint code
```bash
npm run lint
```
- Checks for code quality issues
- Follows Next.js ESLint rules

## Project Structure Quick Reference

```
website/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # About page
│   ├── services/page.tsx  # Services page
│   ├── portfolio/page.tsx # Portfolio page
│   ├── contact/page.tsx   # Contact page
│   ├── layout.tsx         # Root layout (includes Navbar & Footer)
│   └── globals.css        # Global styles + Tailwind
│
├── components/            # React components
│   ├── ui/               # UI components
│   │   ├── background-paths.tsx
│   │   ├── pulse-beams.tsx
│   │   ├── icon-cloud.tsx
│   │   └── button.tsx
│   ├── navbar.tsx        # Navigation component
│   └── footer.tsx        # Footer component
│
├── lib/
│   └── utils.ts          # Utility functions (cn for classnames)
│
└── public/               # Static assets
```

## Customization Guide

### Changing Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: '#66023C',  // Change this
    dark: '#400226',     // And this
    light: '#993366',    // And this
  }
}
```

### Changing Fonts

Edit `app/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap');
```

Then update `tailwind.config.ts`:
```typescript
fontFamily: {
  cormorant: ['YourFont', 'serif'],
}
```

### Adding New Pages

1. Create a new folder in `app/`
2. Add `page.tsx` inside that folder
3. Export a default React component

Example:
```typescript
// app/team/page.tsx
export default function TeamPage() {
  return <div>Team Page</div>
}
```

Access at: http://localhost:3000/team

### Modifying Business Info

Edit the following files:
- `components/footer.tsx` - Footer contact details
- `app/contact/page.tsx` - Contact page information
- `app/layout.tsx` - Site metadata

## Common Issues & Solutions

### Issue: "Module not found" error
**Solution**: Run `npm install` again

### Issue: Port 3000 already in use
**Solution**:
```bash
# Use a different port
npm run dev -- -p 3001
```

### Issue: Styles not updating
**Solution**:
1. Stop the dev server (Ctrl+C)
2. Delete `.next` folder
3. Run `npm run dev` again

### Issue: TypeScript errors
**Solution**: Check `tsconfig.json` and ensure all types are properly imported

## Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts

### Deploy to Netlify

1. Build the site:
```bash
npm run build
```

2. Deploy the `out/` directory to Netlify

### Deploy to GitHub Pages

1. Update `next.config.js` with base path
2. Build: `npm run build`
3. Push the `out/` directory to `gh-pages` branch

## Environment Variables

If you need to add environment variables:

1. Create `.env.local` file in root
2. Add variables:
```
NEXT_PUBLIC_API_URL=https://api.example.com
```

3. Access in code:
```typescript
const apiUrl = process.env.NEXT_PUBLIC_API_URL
```

## Support

For issues or questions:
- Check the [README.md](./README.md)
- Review [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md)
- Visit Next.js documentation: https://nextjs.org/docs

## Next Steps

1. ✅ Run `npm install`
2. ✅ Run `npm run dev`
3. ✅ Open http://localhost:3000
4. ✅ Start customizing!

Happy coding! 🚀
