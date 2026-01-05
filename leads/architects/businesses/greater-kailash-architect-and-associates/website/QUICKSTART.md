# Quick Start Guide

## Getting Started

This is a production-ready Next.js 14 application for Greater Kailash Architect & Associates.

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Navigate to the website directory:
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\greater-kailash-architect-and-associates\website"
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

Create an optimized production build:
```bash
npm run build
```

The static export will be generated in the `/out` directory.

### Project Structure

```
website/
├── app/              # Next.js 14 App Router pages
├── components/       # React components
│   ├── ui/          # Reusable UI components
│   ├── navbar.tsx   # Navigation component
│   └── footer.tsx   # Footer component
├── lib/             # Utility functions
├── public/          # Static assets
└── *.config.*       # Configuration files
```

### Pages

- **Home** (`/`) - Hero with Background Paths animation
- **About** (`/about`) - Company story with team tooltips
- **Services** (`/services`) - Service offerings and process
- **Portfolio** (`/portfolio`) - Project showcase with grid pattern
- **Contact** (`/contact`) - Contact form and information

### Color Scheme

- Primary (Turquoise): `#40e0d0`
- Aqua: `#7fffd4`
- Dark: `#0d3d38`

### Typography

- Headings: Space Grotesk
- Body: Inter

### Key Features

✨ Animated hero with SVG paths
🎨 Custom turquoise/aqua theme
📱 Fully responsive design
♿ WCAG AA accessible
⚡ Optimized with Next.js 14
🎭 Framer Motion animations

### Customization

To customize content, edit the page files in `/app`.
To modify the theme, update `tailwind.config.ts`.
To change components, edit files in `/components`.

### Support

For questions or issues, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

---

**Greater Kailash Architect & Associates**
11 Years of Architectural Excellence
Hauz Khas, Delhi NCR
