# Neha Agarwal Design & Build - Website

A modern Next.js 14 website for Neha Agarwal Design & Build, an architectural firm specializing in Interior Architecture, Heritage Conservation, and Hospitality Design.

## Design Features

### Color Scheme
- **Primary**: Marigold (#eba832)
- **Secondary**: Saffron (#f4c430)
- **Dark**: #1a1508

### Typography
- **Headings**: Lustria (Serif)
- **Body**: Nunito (Sans-serif)

### UI Components
- **Vortex**: Animated particle effect on hero section
- **Background Boxes**: Interactive grid animation on services section
- **Pulse Beams**: Animated beam connections on contact page

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build**: Static export ready

## Project Structure

```
website/
├── app/                      # Next.js app router
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Home page
│   ├── about/               # About page
│   ├── services/            # Services page
│   ├── portfolio/           # Portfolio page
│   └── contact/             # Contact page
├── components/
│   ├── ui/                  # UI components
│   │   ├── vortex.tsx
│   │   ├── background-boxes.tsx
│   │   └── pulse-beams.tsx
│   ├── navbar.tsx           # Navigation component
│   └── footer.tsx           # Footer component
├── lib/
│   └── utils.ts             # Utility functions
└── public/                  # Static assets
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
```

This will create a static export in the `out/` directory.

### Preview Production Build

```bash
npm start
```

## Pages

### Home (/)
- Hero section with Vortex animation
- Services overview with Background Boxes
- Why choose us section
- Testimonials
- Call-to-action

### About (/about)
- Company story
- Design philosophy
- Mission & Vision
- Milestones
- Awards & Recognition

### Services (/services)
- Service offerings with Background Boxes
- Interior Architecture
- Heritage Conservation
- Hospitality Design
- Commercial Spaces
- Our approach
- Project statistics

### Portfolio (/portfolio)
- Project showcase grid
- Portfolio statistics
- Featured projects with images

### Contact (/contact)
- Contact form with Pulse Beams animation
- Contact information
- Business hours
- FAQ section

## Business Information

- **Company**: Neha Agarwal Design & Build
- **Location**: Model Town, Delhi NCR
- **Experience**: 20+ years
- **Projects**: 124+ completed
- **Registration**: CA/77960/2002
- **Affiliations**: IIID, IGBC

## Contact

- **Phone**: +91-11-52211317
- **Mobile**: +91-9823901419
- **Email**: info@nehaagarwaldesi.com

## License

Copyright © 2024 Neha Agarwal Design & Build. All rights reserved.
