# Silhouette Architects - Modern Next.js Website

A stunning, modern website for Silhouette Architects built with Next.js 14, TypeScript, and Tailwind CSS, featuring elegant Prussian Blue design and advanced UI components.

## Features

- **Next.js 14** with App Router for optimal performance
- **TypeScript** for type-safe development
- **Tailwind CSS** with custom Prussian Blue color scheme
- **Framer Motion** for smooth animations
- **Responsive Design** works perfectly on all devices
- **Static Export** ready for deployment anywhere

## Design Elements

### Color Scheme
- **Primary**: Prussian Blue (#003153)
- **Primary Dark**: #001F36
- **Primary Light**: #336B8C

### Typography
- **Headings**: Rufina (serif)
- **Body**: Archivo (sans-serif)

### Featured UI Components

1. **Background Paths** - Animated flowing paths on the hero section
2. **Background Boxes** - Interactive grid animation on the services page
3. **Animated Tooltip** - Dynamic team member tooltips on the about page

## Pages

- **Home** - Hero with Background Paths, services overview, stats, testimonials
- **About** - Company story, team with Animated Tooltips, milestones, credentials
- **Services** - Detailed service descriptions with Background Boxes animation
- **Portfolio** - Project showcase with filtering and animations
- **Contact** - Contact form, information, map, and FAQs

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the website directory:
```bash
cd silhouette-architects/website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

Generate static files for deployment:

```bash
npm run build
```

The static files will be in the `out` directory, ready to deploy to any static hosting service.

## Project Structure

```
website/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   ├── contact/           # Contact page
│   └── globals.css        # Global styles
├── components/
│   ├── ui/                # UI components
│   │   ├── background-boxes.tsx
│   │   ├── background-paths.tsx
│   │   ├── animated-tooltip.tsx
│   │   └── button.tsx
│   ├── Navbar.tsx         # Navigation component
│   └── Footer.tsx         # Footer component
├── lib/
│   └── utils.ts           # Utility functions
├── public/                # Static assets
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # Tailwind configuration
└── package.json           # Dependencies
```

## Key Technologies

- **Next.js 14.2.5** - React framework
- **React 18.3.1** - UI library
- **TypeScript 5.5.3** - Type safety
- **Tailwind CSS 3.4.6** - Styling
- **Framer Motion 11.3.8** - Animations
- **Lucide React** - Icon library
- **Radix UI** - Headless UI components

## Business Information

- **Name**: Silhouette Architects
- **Location**: Nehru Place, Delhi NCR
- **Experience**: 22+ years
- **Projects**: 41+ completed
- **Total Area**: 360,780 sq.ft
- **Team**: 4 professionals, 3 licensed architects

### Services
- Commercial Spaces
- Interior Architecture

### Credentials
- COA Registration: CA/2534/2001
- IGBC Member since 2016
- IIID Member since 2014
- IIA Associate Member since 2010

## Contact

- **Phone**: +91-11-46315925
- **Mobile**: +91-8790243459
- **Email**: info@silhouettearchi.com
- **Website**: [In Development]

## Deployment

This website is configured for static export and can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply run `npm run build` and upload the `out` directory to your hosting provider.

## License

© 2024 Silhouette Architects. All rights reserved.

## Support

For technical support or inquiries about this website, contact the development team.

---

Built with passion and attention to detail by the Silhouette Architects development team.
