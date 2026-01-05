# Contemporary Planning Studio - Next.js 14 Website

A modern, professional architecture firm website built with Next.js 14 featuring a warm sand/beige color palette with burnt sienna accents.

## Design System

- **Primary Color**: Burnt Sienna (#E07A5F)
- **Secondary Color**: Warm Sand/Beige (#F4F1DE)
- **Typography**: Oswald (headings) + Roboto (body)
- **Components**: Background Paths + Dotted Surface patterns

## Features

- Static site generation with `output: 'export'`
- Fully responsive design
- 5 pages: Home, About, Services, Portfolio, Contact
- Reusable UI components
- Modern animations and transitions
- SEO optimized
- TypeScript support

## Project Structure

```
website/
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── portfolio/
│   │   ├── services/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── BackgroundPaths.tsx
│       ├── DottedSurface.tsx
│       ├── Footer.tsx
│       └── Navbar.tsx
├── public/
│   └── images/
├── next.config.js
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This will generate a static site in the `out/` directory.

## Pages

- **Home** (`/`) - Hero section, services overview, featured projects, stats, CTA
- **About** (`/about`) - Company story, credentials, values
- **Services** (`/services`) - Detailed service offerings and process
- **Portfolio** (`/portfolio`) - Project showcase with categories
- **Contact** (`/contact`) - Contact form and information

## Company Information

- **Name**: Contemporary Planning Studio
- **Location**: Okhla, Delhi NCR, India
- **Phone**: +91-11-59393749, +91-9863536215
- **Email**: contact@contemporarypla@yahoo.com
- **Experience**: 24 years
- **Projects**: 89+ completed
- **Team**: 7 professionals

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- CSS Modules
- Static Site Generation

## License

All rights reserved © 2025 Contemporary Planning Studio
