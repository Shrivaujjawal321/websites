# Defence Colony Design Associates - Website

A modern, production-ready Next.js 14 website for Defence Colony Design Associates, an architecture firm specializing in Commercial Spaces, Interior Architecture, and Urban Planning.

## Design Philosophy

This website follows a bold, art-driven UI design approach with:

- **Color Scheme**: GRAPHITE / ASH GRAY palette (#3d3d3d primary, #8e8e8e ash, #f7f7f7 light)
- **Typography**: Josefin Sans for headings, Lato for body text
- **Visual Style**: Industrial Chic with modern, intentional design choices
- **Components**: Three advanced UI components for distinctive visual appeal
  - Vortex: Animated particle effect for hero section
  - Background Boxes: Interactive grid animation for services
  - Pulse Beams: Animated connection beams for contact page

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom color palette
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Output**: Static export for easy deployment

## Project Structure

```
website/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Homepage (with Vortex)
│   ├── about/             # About page
│   ├── services/          # Services page (with Background Boxes)
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page (with Pulse Beams)
├── components/            # React components
│   ├── ui/               # UI components
│   │   ├── vortex.tsx
│   │   ├── background-boxes.tsx
│   │   └── pulse-beams.tsx
│   ├── navbar.tsx        # Site navigation
│   └── footer.tsx        # Site footer
├── lib/                  # Utilities
│   └── utils.ts          # cn() function for class merging
└── public/               # Static assets
    └── images/           # Project images
```

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

Build for production:
```bash
npm run build
```

This creates a static export in the `out/` directory.

### Preview Production Build

After building:
```bash
npm run start
```

## Features

### Pages

1. **Homepage** (`/`)
   - Hero section with Vortex animated background
   - Why choose us section with key differentiators
   - Services overview
   - Client testimonial
   - Call-to-action sections

2. **About** (`/about`)
   - Company story and history
   - Design philosophy
   - Mission and vision
   - Milestones timeline
   - Awards and recognition
   - Credentials and affiliations

3. **Services** (`/services`)
   - Hero with Background Boxes animation
   - Three main services:
     - Commercial Spaces
     - Interior Architecture
     - Urban Planning
   - Service deliverables and process
   - Project statistics

4. **Portfolio** (`/portfolio`)
   - Project showcase grid
   - Filter by category
   - Project details with metadata
   - Impact statistics

5. **Contact** (`/contact`)
   - Hero with Pulse Beams animation
   - Contact information
   - Contact form with validation
   - FAQ section
   - Business hours

### Components

- **Navbar**: Responsive navigation with mobile menu
- **Footer**: Comprehensive footer with links and contact info
- **Vortex**: Animated particle vortex background
- **Background Boxes**: Interactive animated grid
- **Pulse Beams**: Animated connection beams

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette:

```typescript
colors: {
  graphite: {
    DEFAULT: '#3d3d3d',
    // ... more shades
  },
  ash: {
    DEFAULT: '#8e8e8e',
    // ... more variants
  },
}
```

### Typography

Fonts are defined in `app/layout.tsx`:
- Josefin Sans (headings)
- Lato (body text)

### Content

Business information is embedded in the pages. Update the following files:
- `app/page.tsx` - Homepage content
- `app/about/page.tsx` - About page content
- `app/services/page.tsx` - Services content
- `app/contact/page.tsx` - Contact information

## Images

Add project images to `public/images/`:
- `project-1.jpg`
- `project-2.jpg`
- `project-3.jpg`
- `project-4.jpg`

Currently using placeholder gradients. Replace with actual images for production.

## Deployment

This project is configured for static export and can be deployed to:

- **Vercel**: Connect your repository for automatic deployments
- **Netlify**: Deploy the `out/` folder after building
- **GitHub Pages**: Push the `out/` folder to gh-pages branch
- **Any static hosting**: Upload the `out/` folder contents

## Business Information

- **Name**: Defence Colony Design Associates
- **Location**: Model Town, Delhi NCR
- **Phone**: +91-11-88474849, +91-8826024401
- **Email**: contact@defencecolonyde@outlook.com
- **Experience**: 10 years
- **Projects**: 70+ completed
- **Team**: 15 professionals
- **Registration**: CA/78124/2006

## License

Copyright © 2024 Defence Colony Design Associates. All rights reserved.
