# Creative Architecture Studio Website

A modern, elegant website for Creative Architecture Studio built with Next.js 14, featuring a sophisticated DEEP PLUM and GOLD color scheme with Vollkorn and Inter typography.

## Features

- **Next.js 14** with `output: 'export'` for static site generation
- **TypeScript** for type safety
- **Tailwind CSS** for styling with custom DEEP PLUM and GOLD color palette
- **Framer Motion** for smooth animations
- **Three.js & React Three Fiber** for 3D canvas effects
- **Vortex Background** component for dynamic hero sections
- **Canvas Reveal Effect** for interactive service cards
- **Responsive Design** optimized for all devices
- **5 Pages**: Home, About, Services, Portfolio, Contact

## Design System

### Color Palette
- **Primary**: Deep Plum (#1a0a12 to #4a1f33)
- **Accent**: Gold (#d4a017 to #b8860b)
- **Background**: Deep Plum variations with subtle gradients

### Typography
- **Headings**: Vollkorn (Serif) - Elegant and authoritative
- **Body**: Inter (Sans-serif) - Clean and readable

### Components
- Vortex animated background
- Canvas Reveal Effect with gold particles
- Custom button variants
- Navbar with mobile menu
- Comprehensive footer

## Installation

1. Navigate to the website directory:
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\creative-architecture-studio\website"
```

2. Install dependencies:
```bash
npm install
```

3. Add images to `/public/images/` directory (see `/public/images/README.md` for details)

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
```

This will generate a static site in the `out` directory that can be deployed to any static hosting service.

## Project Structure

```
website/
├── app/                      # Next.js 14 app directory
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── portfolio/           # Portfolio page
│   ├── services/            # Services page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── ui/                  # UI components
│   │   ├── button.tsx
│   │   ├── canvas-reveal-effect.tsx
│   │   └── vortex.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/                     # Utility functions
│   └── utils.ts
├── public/                  # Static assets
│   └── images/             # Image files
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Pages

### Home (/)
- Vortex animated hero with company introduction
- Services overview with Canvas Reveal cards
- Why Choose Us section
- Featured projects gallery
- Client testimonials
- Call-to-action

### About (/about)
- Company story and history
- Design philosophy
- Mission and vision
- Milestones timeline
- Credentials and awards

### Services (/services)
- Detailed service offerings
- Hospitality Design
- Educational Spaces
- Healthcare Architecture
- Process breakdown
- Project statistics

### Portfolio (/portfolio)
- Project showcase with filtering
- 8 sample projects across categories
- Project details (location, year, area)
- Impact statistics

### Contact (/contact)
- Contact information
- Interactive contact form
- Business hours
- FAQ section

## Customization

### Colors
Edit `tailwind.config.ts` to modify the deep-plum and gold color values.

### Content
Update content directly in the page components within the `app/` directory.

### Images
Replace placeholder images in `/public/images/` with actual project photos.

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **Simplex Noise** - Noise generation for Vortex
- **Lucide React** - Icon library
- **Radix UI** - Unstyled UI components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2024 Creative Architecture Studio. All rights reserved.

## Contact

For questions about this website, contact:
- Email: info@creativearchite.com
- Phone: +91-8899576112
- Location: Preet Vihar, Delhi NCR, India
