# Shweta Rao Architecture Studio - Modern Next.js Website

A premium Next.js 14 website for Shweta Rao Architecture Studio, featuring a unique Hunter Green color theme and advanced UI animations.

## Features

- **Next.js 14** with App Router and TypeScript
- **Custom Hunter Green Theme** - Rich, dark yellowish-green color palette (#355E3B)
- **Premium Typography** - Prata for headings, Asap for body text
- **Advanced UI Components**:
  - Background Boxes with interactive hover effects
  - Animated Tooltips for team members
  - Animated Grid Pattern backgrounds
- **Framer Motion Animations** throughout
- **Fully Responsive Design**
- **Static Site Generation** with `output: 'export'`
- **SEO Optimized**

## Design Theme

**Color Scheme: Hunter Green**
- Primary: #355E3B (Hunter Green)
- Dark: #234028
- Light Accents: #5B8A62

**Typography:**
- Headings: Prata (serif)
- Body: Asap (sans-serif)

## Pages

1. **Home** - Hero with Background Boxes, stats, services preview, featured projects, team tooltips
2. **About** - Company story, philosophy, mission & vision, milestones, awards, credentials
3. **Services** - Heritage Conservation and Landscape Architecture services with detailed processes
4. **Portfolio** - Filterable project showcase with 86+ projects
5. **Contact** - Contact form, info cards, map, FAQs

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Build

```bash
# Create production build
npm run build
```

This will generate a static export in the `out` directory.

### Preview Production Build

```bash
# Build first
npm run build

# Serve the static files (you can use any static file server)
npx serve@latest out
```

## Project Structure

```
shweta-rao-architecture-studio/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── animated-grid.tsx
│   │   ├── animated-tooltip.tsx
│   │   └── background-boxes.tsx
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/
│   └── utils.ts
├── public/
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.ts
└── tsconfig.json
```

## Tech Stack

- **Framework**: Next.js 14.2.18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Prata, Asap)

## Business Information

**Shweta Rao Architecture Studio**
- **Location**: Malviya Nagar, Delhi NCR
- **Experience**: 16 years
- **Projects**: 86+ completed
- **Total Area**: 430,669 sq.ft
- **Specializations**: Heritage Conservation, Landscape Architecture
- **COA Registration**: CA/29066/2013
- **Memberships**: IIID (since 2020), IGBC (since 2021)

### Contact
- **Phone**: +91-11-67527206, +91-9943184205
- **Email**: info@shwetaraoarchit.com
- **Website**: Built with modern Next.js technology

## Key Features Implemented

### UI Components

1. **Background Boxes** - Interactive grid with hover color effects using Hunter Green palette
2. **Animated Tooltip** - Team member tooltips with smooth spring animations
3. **Animated Grid Pattern** - Subtle animated background grids for visual depth

### Design Principles

- Hunter Green color theme throughout
- High contrast, accessible design (WCAG AA compliant)
- Sophisticated animations that enhance UX without distraction
- Mobile-first responsive design
- Fast loading with optimized images

## Deployment

The site is configured for static export. You can deploy to:

- **Vercel**: Connect your Git repository
- **Netlify**: Drag and drop the `out` folder
- **GitHub Pages**: Push the `out` folder to gh-pages branch
- **Any Static Host**: Upload the `out` folder

## Customization

### Colors

Edit `tailwind.config.ts` to modify the Hunter Green theme:

```typescript
colors: {
  hunter: {
    DEFAULT: '#355E3B',
    // ... other shades
  },
}
```

### Typography

Fonts are configured in `app/layout.tsx`. Change to different Google Fonts as needed.

### Content

All content is embedded in the page components. Update the text, images, and data directly in the respective page files.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Shweta Rao Architecture Studio. All rights reserved.

## Credits

Built with modern web technologies following UI design best practices for architectural firms.
