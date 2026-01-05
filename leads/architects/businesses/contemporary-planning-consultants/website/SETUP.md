# Setup Instructions for Contemporary Planning Consultants Website

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn** or **pnpm**
- A code editor (VS Code recommended)

## Installation Steps

### 1. Navigate to Project Directory

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\contemporary-planning-consultants\website"
```

### 2. Install Dependencies

Choose one of the following package managers:

**Using npm:**
```bash
npm install
```

**Using yarn:**
```bash
yarn install
```

**Using pnpm:**
```bash
pnpm install
```

This will install all required dependencies including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js & React Three Fiber
- Simplex Noise
- Lucide React (icons)
- Radix UI components
- And more...

### 3. Add Project Images

Replace placeholder images in `public/images/` with actual project photos:

1. Navigate to: `public/images/`
2. Replace these files with high-quality images:
   - `project-1.jpg` - Residential project
   - `project-2.jpg` - Commercial project
   - `project-3.jpg` - Institutional project
   - `project-4.jpg` - Hospitality project

**Image Requirements:**
- Format: JPG or PNG
- Recommended size: 1200x800px
- Aspect ratio: 3:2
- File size: < 500KB (optimized)

### 4. Run Development Server

Start the development server:

**Using npm:**
```bash
npm run dev
```

**Using yarn:**
```bash
yarn dev
```

**Using pnpm:**
```bash
pnpm dev
```

The website will be available at: [http://localhost:3000](http://localhost:3000)

### 5. Build for Production

When ready to deploy, build the static site:

**Using npm:**
```bash
npm run build
```

**Using yarn:**
```bash
yarn build
```

**Using pnpm:**
```bash
pnpm build
```

The static files will be generated in the `out/` directory.

## Development

### File Structure

```
website/
├── app/                      # Next.js App Router
│   ├── page.tsx             # Home page
│   ├── about/page.tsx       # About page
│   ├── services/page.tsx    # Services page
│   ├── portfolio/page.tsx   # Portfolio page
│   ├── contact/page.tsx     # Contact page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── Navbar.tsx          # Navigation
│   ├── Footer.tsx          # Footer
│   └── ui/                 # UI components
│       ├── vortex.tsx      # Vortex animation
│       ├── pulse-beams.tsx # Pulse Beams animation
│       └── button.tsx      # Button component
├── lib/                    # Utilities
│   └── utils.ts           # Helper functions
├── public/                # Static assets
│   └── images/           # Project images
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── tailwind.config.ts    # Tailwind config
└── next.config.js        # Next.js config
```

### Key Features

1. **Mauve/Dusty Purple Design**
   - Custom color palette based on mauve tones
   - Professional and sophisticated aesthetic
   - Defined in `tailwind.config.ts`

2. **Typography System**
   - Headings: Bitter (serif)
   - Body: Cabin (sans-serif)
   - Loaded via Google Fonts in `layout.tsx`

3. **Advanced UI Components**
   - **Vortex**: Particle animation background
   - **Pulse Beams**: Animated SVG beam effects
   - Built with Framer Motion for smooth animations

4. **Static Export**
   - Configured with `output: 'export'`
   - No server required
   - Can be deployed to any static host

## Customization

### Update Content

Edit page content directly in the respective files:
- **Home**: `app/page.tsx`
- **About**: `app/about/page.tsx`
- **Services**: `app/services/page.tsx`
- **Portfolio**: `app/portfolio/page.tsx`
- **Contact**: `app/contact/page.tsx`

### Change Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  mauve: {
    50: '#faf8fb',
    // ... modify these values
    950: '#34263c',
  },
}
```

### Modify Navigation

Edit `components/Navbar.tsx` to add/remove menu items:
```typescript
const navLinks = [
  { href: "/", label: "Home" },
  // Add more links here
];
```

### Update Contact Information

Edit `components/Footer.tsx` and `app/contact/page.tsx`

## Deployment

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Option 2: Netlify

1. Build the project
2. Drag and drop the `out/` folder to [Netlify](https://app.netlify.com/)

### Option 3: GitHub Pages

1. Build: `npm run build`
2. Push `out/` folder to your repository
3. Enable GitHub Pages in repository settings

### Option 4: Self-Hosted

1. Build: `npm run build`
2. Upload `out/` folder contents to your web server
3. Configure your web server to serve the files

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:
```bash
npm run dev -- -p 3001
```

### Module Not Found Errors

Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

1. Check Node.js version: `node -v` (should be 18+)
2. Clear Next.js cache: `rm -rf .next`
3. Rebuild: `npm run build`

### Image Loading Issues

Ensure images are in `public/images/` and use correct file extensions.

## Support

For technical support with the website:

**Contemporary Planning Consultants**
- Email: info@contemporarypla.com
- Phone: +91-7036116069
- Location: Mayur Vihar, Delhi NCR

## Technology Stack

- **Framework**: Next.js 14.2.5
- **Language**: TypeScript 5.5.4
- **Styling**: Tailwind CSS 3.4.10
- **Animations**: Framer Motion 11.3.28
- **3D Graphics**: Three.js 0.167.1, React Three Fiber 8.17.5
- **Icons**: Lucide React 0.428.0
- **UI Components**: Radix UI, shadcn/ui
- **Noise Generation**: Simplex Noise 4.0.1

## License

© 2024 Contemporary Planning Consultants. All rights reserved.
