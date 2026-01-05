# Creative Architect & Associates - Next.js Website

A modern, responsive architect portfolio website built with Next.js 14, featuring a Peacock Teal color scheme and elegant typography.

## Features

- **Next.js 14** with App Router and static export
- **Peacock Teal Color Scheme** - Professional and elegant design
- **Custom Typography** - Archivo (headings) + Mukta (body text)
- **Interactive Components**:
  - Background Boxes - Animated floating boxes effect
  - Animated Tooltips - Smooth hover tooltips
  - Responsive Navbar with mobile menu
  - Professional Footer with social links
- **5 Pages**:
  - Home - Hero, services, portfolio preview, stats, CTA
  - About - Company story, credentials, values, team
  - Services - 4 main services with detailed descriptions
  - Portfolio - Project showcase with filtering
  - Contact - Contact form, info cards, map section
- **Fully Responsive** - Mobile-first design
- **SEO Optimized** - Meta tags, semantic HTML
- **Performance Optimized** - Static export for fast loading

## Tech Stack

- **Framework**: Next.js 14.2.18
- **UI**: React 18, TypeScript
- **Styling**: Tailwind CSS 3.4
- **Fonts**: Google Fonts (Archivo, Mukta)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

Build static export:
```bash
npm run build
```

The static files will be in the `out` directory.

### Start Production Server

```bash
npm start
```

## Project Structure

```
website/
├── app/                      # Next.js App Router
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── portfolio/           # Portfolio page
│   ├── services/            # Services page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/              # Reusable components
│   ├── AnimatedTooltip.tsx  # Tooltip component
│   ├── BackgroundBoxes.tsx  # Animated background
│   ├── Footer.tsx           # Site footer
│   └── Navbar.tsx           # Navigation bar
├── public/
│   └── images/              # Image assets
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies

```

## Color Scheme - Peacock Teal

- **Primary**: #008b9c (Peacock Teal 500)
- **Light**: #1abbc9 (Peacock Teal 400)
- **Dark**: #005561 (Peacock Teal 700)
- **Background Tints**: 50-900 scale

## Typography

- **Headings**: Archivo (400-900 weights)
- **Body**: Mukta (300-700 weights)

## Components

### BackgroundBoxes
Animated floating geometric boxes in the background with peacock teal gradient.

### AnimatedTooltip
Smooth animated tooltips that appear on hover with customizable positioning.

### Navbar
Responsive navigation with mobile menu, smooth transitions, and active link highlighting.

### Footer
Multi-column footer with links, contact info, and social media icons.

## Customization

### Colors
Edit `tailwind.config.js` to modify the peacock-teal color palette:

```js
colors: {
  'peacock-teal': {
    50: '#e6f7f9',
    // ... more shades
  }
}
```

### Fonts
Change fonts in `tailwind.config.js` and update Google Fonts import in `app/globals.css`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Creative Architect & Associates. All rights reserved.

## Contact

- **Location**: Green Park, Delhi NCR, India
- **Phone**: +91-11-95741628 | +91-8775520830
- **Email**: contact@creativearchite@gmail.com
- **Hours**: Mon-Fri: 10AM - 6PM, Sat: 10AM - 2PM
