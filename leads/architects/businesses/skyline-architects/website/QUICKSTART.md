# Skyline Architects - Quick Start Guide

## Installation & Setup

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Step 1: Install Dependencies

Navigate to the project directory:
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\skyline-architects\website"
```

Install all required packages:
```bash
npm install
```

### Step 2: Run Development Server

Start the local development server:
```bash
npm run dev
```

The website will be available at: **http://localhost:3000**

### Step 3: Build for Production

Create a production build:
```bash
npm run build
```

This generates a static export in the `out/` directory, ready for deployment.

## Project Structure

```
website/
├── app/              # Pages (Home, About, Services, Portfolio, Contact)
├── components/       # Reusable components (Navbar, Footer, UI components)
├── lib/              # Utility functions
├── public/           # Static assets (favicon, images)
└── Config files      # next.config.js, tailwind.config.ts, etc.
```

## Key Pages

- **Home** (`/`): Background Paths hero, services overview
- **About** (`/about`): Team showcase with Animated Tooltip
- **Services** (`/services`): Background Boxes hero, service details
- **Portfolio** (`/portfolio`): Project gallery
- **Contact** (`/contact`): Contact form and information

## UI Components Implemented

### 1. Background Paths
- Animated SVG path backgrounds
- Used in Home page hero
- Letter-by-letter title animation

### 2. Background Boxes
- Interactive grid with hover effects
- Used in Services page hero
- Charcoal-themed color transitions

### 3. Animated Tooltip
- Team member showcase
- Used in About page
- 3D rotation effects

## Color Scheme: Charcoal

```css
Primary:   #36454F (Charcoal)
Dark:      #1F2A30 (Charcoal Dark)
Light:     #5A7080 (Charcoal Light)
```

## Typography

- **Headings**: Special Elite (typewriter-style)
- **Body**: Karla (modern sans-serif)

## Customization

### Update Content
Edit page files in `app/` directory:
- `app/page.tsx` - Home page
- `app/about/page.tsx` - About page
- `app/services/page.tsx` - Services page
- etc.

### Change Colors
Edit `tailwind.config.ts`:
```typescript
charcoal: {
  DEFAULT: "#36454F",
  dark: "#1F2A30",
  light: "#5A7080",
  // Add custom shades
}
```

### Modify Typography
Edit `app/layout.tsx` to change font imports.

## Deployment

### Option 1: Vercel (Recommended)
1. Push code to GitHub/GitLab
2. Import project in Vercel
3. Deploy automatically

### Option 2: Netlify
1. Run `npm run build`
2. Deploy the `out/` folder to Netlify

### Option 3: Static Hosting
1. Run `npm run build`
2. Upload `out/` directory to any static host

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Run production build locally
npm run lint     # Run ESLint
```

## Business Information

Update contact details in:
- `components/Footer.tsx`
- `app/contact/page.tsx`

Current info:
- Location: South Extension, Delhi NCR
- Phone: +91-11-37491087, +91-8890770762
- Email: contact@skylinearchitec@outlook.com

## Troubleshooting

### Issue: Dependencies not installing
**Solution**: Delete `node_modules` and run `npm install` again

### Issue: Build errors
**Solution**: Ensure Node.js version is 18.x or higher

### Issue: Images not loading
**Solution**: Check image URLs in component files

## Support

For questions or issues, refer to:
- README.md - Full documentation
- IMPLEMENTATION_REPORT.md - Technical details

## Tech Stack

- **Framework**: Next.js 14.2.18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Library**: Custom components with shadcn/ui patterns

---

Happy coding! Visit http://localhost:3000 to see your website.
