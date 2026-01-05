# Deepa Menon Space Designers - Modern Architecture Website

A modern, elegant Next.js 14 website for Deepa Menon Space Designers, an architectural firm based in Noida Sector 18, Delhi NCR.

## Design Philosophy

This website follows an art-driven UI design approach with:

- **Typography**: Bitter (serif) for headings, Karla (sans-serif) for body text
- **Color Scheme**:
  - Moss Green (#5a6f52) - Primary
  - Earth Brown (#8b7355) - Secondary
  - Cream (#f4f1ea) - Background
- **UI Components**: Custom animated components for visual storytelling

## Features

- Modern, responsive design with Next.js 14 App Router
- Animated UI components:
  - Background Paths - Hero section with flowing animated paths
  - Animated Grid Pattern - Dynamic grid backgrounds
  - Dotted Surface - 3D particle surface using Three.js
- Framer Motion animations for smooth transitions
- Static site generation (SSG) ready with `output: 'export'`
- SEO optimized with metadata
- Fully accessible and WCAG compliant color schemes

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js
- **UI Components**: Custom shadcn-inspired components
- **Icons**: Lucide React

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   └── ui/
│       ├── button.tsx              # Button component
│       ├── background-paths.tsx    # Animated paths hero
│       ├── animated-grid-pattern.tsx  # Grid animation
│       └── dotted-surface.tsx      # 3D particle surface
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies

```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

Build the static site:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This will generate a static site in the `out/` directory, ready for deployment.

### Run Production Build

```bash
npm run start
# or
yarn start
# or
pnpm start
```

## Pages

### Home (`/`)
- Hero section with Background Paths animation
- Statistics showcase
- Services overview
- Why choose us section
- Client testimonial
- Call-to-action

### About (`/about`)
- Company story and history
- Design philosophy
- Mission and vision
- Milestones timeline
- Awards and recognition
- Credentials and affiliations

### Services (`/services`)
- Comprehensive service listings:
  - Landscape Architecture
  - Commercial Spaces
  - Hospitality Design
- Detailed process explanations
- Project statistics
- Approach methodology

### Portfolio (`/portfolio`)
- Project showcase with Dotted Surface background
- Project grid with images and details
- Filtering by category
- Project statistics
- Client testimonials

### Contact (`/contact`)
- Contact form with validation
- Office information
- Business hours
- FAQ section
- Map placeholder

## Color Palette

```css
/* Primary - Moss Green */
--moss-50: #f4f6f3
--moss-500: #5a6f52  /* Primary */
--moss-700: #384533
--moss-800: #2e382b

/* Secondary - Earth Brown */
--earth-50: #f7f4f1
--earth-500: #8b7355  /* Secondary */
--earth-700: #5e4a39

/* Background - Cream */
--cream: #f4f1ea
```

## Fonts

- **Bitter** - Serif font for headings (Google Fonts)
- **Karla** - Sans-serif font for body text (Google Fonts)

## Deployment

This site is configured for static export and can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply deploy the `out/` directory after running `npm run build`.

## Business Information

**Deepa Menon Space Designers**
- Location: Noida Sector 18, Delhi NCR
- Experience: 9+ years
- Projects: 113+ completed
- Team: 13 professionals
- Specializations: Landscape Architecture, Commercial Spaces, Hospitality Design

## Contact

- **Phone**: +91-8835365881
- **Office**: +91-11-47316397
- **Email**: info@deepamenonspace.com
- **Projects**: projects@deepamenonspacedesigners.com

## License

Private and Confidential - All rights reserved to Deepa Menon Space Designers

## Credits

Design and Development: Built with modern web technologies following art-driven UI principles.
