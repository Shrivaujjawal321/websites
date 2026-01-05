# Nikhil Jain Design Associates - Modern Website

A stunning Next.js 14 website for Nikhil Jain Design Associates, featuring a unique Byzantium Purple color scheme and advanced UI components.

## Features

### Design System
- **Color Scheme**: Byzantium Purple (#702963) with rich imperial purple tones
- **Typography**:
  - Headings: Italiana (serif)
  - Body: Karla (sans-serif)
- **Advanced UI Components**:
  - Background Boxes - Interactive animated grid
  - Icon Cloud (Animated Tooltips) - Team member showcase
  - Pulse Beams - Animated connection lines

### Pages
1. **Home** - Hero with Background Boxes, services, featured projects, team showcase
2. **About** - Company story with Pulse Beams hero, philosophy, milestones, awards
3. **Services** - Detailed service offerings with visual presentations
4. **Portfolio** - Filterable project gallery with 12 projects
5. **Contact** - Contact form, map, FAQs, and business information

### Technical Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build**: Static export ready

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. The static site will be generated in the `out` folder.

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and navigation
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
│   ├── layout/
│   │   ├── Navbar.tsx      # Navigation component
│   │   └── Footer.tsx      # Footer component
│   └── ui/
│       ├── background-boxes.tsx    # Background Boxes component
│       ├── animated-tooltip.tsx    # Icon Cloud component
│       └── pulse-beams.tsx         # Pulse Beams component
├── lib/
│   └── utils.ts            # Utility functions
└── public/
    └── images/             # Static images
```

## Business Information

**Firm**: Nikhil Jain Design Associates
**Location**: Hauz Khas, Delhi NCR
**Experience**: 9+ years
**Specializations**: Residential Design, Healthcare Architecture, Landscape Architecture, Commercial Spaces
**Design Philosophy**: Sustainable design that respects environment and culture

**Contact**:
- Phone: +91-8764978262, +91-11-78831394
- Email: contact@nikhiljaindesig@yahoo.com
- COA Registration: CA/7154/2019
- IIID Member since 2016

**Awards**:
- World Architecture Festival Award Nominee (2018)
- JK AYA Designer of the Year (2023)

## Color Palette

```css
byzantium-50:  #F5E8F3
byzantium-100: #E8D0E4
byzantium-200: #D1A1C9
byzantium-300: #B565A7
byzantium-400: #994785
byzantium-500: #702963  /* Primary */
byzantium-600: #5A214F
byzantium-700: #4A1942  /* Dark */
byzantium-800: #3A1434
byzantium-900: #2A0F26
byzantium-950: #1A0918
```

## Deployment

This website is configured for static export. After building:

1. Upload the `out` folder to your web hosting
2. Configure your server to serve `index.html` as the default file
3. Ensure all routes are properly handled for SPA navigation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Nikhil Jain Design Associates. All rights reserved.
