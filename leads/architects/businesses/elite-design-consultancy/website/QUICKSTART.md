# Quick Start Guide

## Elite Design Consultancy - Next.js Website

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\elite-design-consultancy\website"
```

2. **Install dependencies:**
```bash
npm install
```

This will install all required packages:
- Next.js 14.2.5
- React 18.3.1
- Framer Motion 11.3.19
- Simplex Noise 4.0.1
- Next Themes 0.3.0
- React Icon Cloud 4.1.4
- Lucide React 0.424.0
- Tailwind CSS 3.4.7
- TypeScript 5.5.4
- And all their dependencies

### Development

**Run the development server:**
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Building for Production

**Create a production build:**
```bash
npm run build
```

This will generate a static site in the `out/` directory.

**Preview the production build:**
```bash
npm run start
```

### Project Pages

- **Home**: http://localhost:3000/
- **About**: http://localhost:3000/about
- **Services**: http://localhost:3000/services
- **Portfolio**: http://localhost:3000/portfolio
- **Contact**: http://localhost:3000/contact

### Key Features to Test

1. **Vortex Animation** (Home page hero)
   - Should see jade green particles flowing smoothly
   - Responsive to screen size

2. **Interactive Icon Cloud** (Home page services section)
   - 3D rotating cloud of architecture tool icons
   - Should spin continuously

3. **Animated Grid Pattern** (Portfolio page)
   - Subtle grid animation in background
   - Squares fade in and out randomly

4. **Responsive Navigation**
   - Desktop: horizontal menu
   - Mobile: hamburger menu

5. **Contact Form**
   - All fields with validation
   - Success message on submit

### Customization

#### Colors
Edit `tailwind.config.ts` to modify the jade/seafoam color scheme

#### Fonts
Modify `app/layout.tsx` to change Quicksand/Hind fonts

#### Content
Edit page files in `app/` directory:
- `app/page.tsx` - Home
- `app/about/page.tsx` - About
- `app/services/page.tsx` - Services
- `app/portfolio/page.tsx` - Portfolio
- `app/contact/page.tsx` - Contact

### Deployment

The site is configured for static export. After running `npm run build`, deploy the `out/` folder to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

### Troubleshooting

**Issue: Dependencies not installing**
- Solution: Delete `node_modules` and `package-lock.json`, run `npm install` again

**Issue: Vortex animation not showing**
- Solution: Check browser console for errors, ensure all dependencies installed

**Issue: Build fails**
- Solution: Check TypeScript errors with `npm run lint`

### Support

For questions about the architecture firm:
- Email: info@elitedesigncons.com
- Phone: +91-9827602156

For technical issues with the website code:
- Review the README.md
- Check IMPLEMENTATION_REPORT.md for details
