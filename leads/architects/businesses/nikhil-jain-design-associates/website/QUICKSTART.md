# Quick Start Guide

## Installation & Setup

### 1. Install Dependencies
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\nikhil-jain-design-associates\website"
npm install
```

### 2. Development Mode
```bash
npm run dev
```
Visit: http://localhost:3000

### 3. Build for Production
```bash
npm run build
```

The static site will be generated in the `out` folder.

## Project Highlights

### Design Features
- **Byzantium Purple Theme**: Unique imperial purple color scheme
- **Premium Typography**: Italiana (serif) + Karla (sans-serif)
- **Advanced UI Components**:
  - Background Boxes (animated grid)
  - Icon Cloud (team tooltips)
  - Pulse Beams (connection animations)

### Pages
1. **Home** (`/`) - Hero, services, projects, team
2. **About** (`/about`) - Story, philosophy, milestones, awards
3. **Services** (`/services`) - 4 service categories with details
4. **Portfolio** (`/portfolio`) - 12 projects with category filter
5. **Contact** (`/contact`) - Form, map, FAQ

### Key Technologies
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React Icons

## File Structure
```
website/
├── app/                    # Pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home
│   ├── about/
│   ├── services/
│   ├── portfolio/
│   └── contact/
├── components/
│   ├── layout/            # Navbar, Footer
│   └── ui/                # UI components
├── lib/                   # Utilities
└── public/                # Static assets
```

## Customization

### Colors
Edit `tailwind.config.ts` to modify the Byzantium theme:
```typescript
colors: {
  byzantium: {
    500: '#702963',  // Primary color
    // ... other shades
  }
}
```

### Content
- Business info: Update in page components
- Contact details: Edit `components/layout/Footer.tsx`
- Projects: Modify `app/portfolio/page.tsx`
- Services: Update `app/services/page.tsx`

## Deployment

1. Build: `npm run build`
2. Upload `out` folder to hosting
3. Configure server for SPA routing
4. Ensure static file serving is enabled

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Support
For issues or questions, refer to:
- README.md - Detailed documentation
- IMPLEMENTATION_REPORT.md - Complete implementation details
