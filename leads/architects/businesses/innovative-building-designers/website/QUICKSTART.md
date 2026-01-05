# Quick Start Guide

## Installation & Setup

1. **Navigate to the website directory**:
   ```bash
   cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\innovative-building-designers\website"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Visit [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
```

The static site will be generated in the `out` directory.

## Project Structure

```
website/
├── app/                 # Next.js 14 App Router
│   ├── page.tsx        # Home (Canvas Reveal)
│   ├── about/          # About (Background Paths)
│   ├── services/       # Services
│   ├── portfolio/      # Portfolio
│   └── contact/        # Contact (Pulse Beams)
├── components/         # React components
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── ui/            # Custom UI components
├── lib/               # Utilities
└── public/            # Static assets
```

## Key Features

- **Canvas Reveal Effect**: Interactive WebGL animation on home page
- **Background Paths**: Animated SVG paths on about page
- **Pulse Beams**: Connection beams animation on contact page
- **Responsive Design**: Mobile-first approach
- **Custom Colors**: Cerise (#de3163) and Cherry (#c41e3a)
- **Custom Fonts**: Yeseva One (headings), Hind Madurai (body)

## Pages

1. **Home** (`/`) - Hero with Canvas Reveal, services overview, testimonials
2. **About** (`/about`) - Company story, philosophy, milestones, awards
3. **Services** (`/services`) - 4 detailed service offerings
4. **Portfolio** (`/portfolio`) - 8 project showcases
5. **Contact** (`/contact`) - Form, contact info, FAQ

## Customization

### Update Colors
Edit `tailwind.config.ts` and `app/globals.css`

### Add Projects
Edit the `projects` array in `app/portfolio/page.tsx`

### Modify Services
Edit the `services` array in `app/services/page.tsx`

### Update Contact Info
Edit `components/footer.tsx` and `app/contact/page.tsx`

## Dependencies

- Next.js 14.2.5
- React 18.3.1
- TypeScript 5.5.4
- Tailwind CSS 3.4.9
- Framer Motion 11.3.28
- Three.js & React Three Fiber
- Radix UI
- Lucide React Icons

## Deployment

The site is configured for static export and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply upload the contents of the `out` directory after running `npm run build`.

## Support

For detailed implementation information, see `IMPLEMENTATION_REPORT.md`.
