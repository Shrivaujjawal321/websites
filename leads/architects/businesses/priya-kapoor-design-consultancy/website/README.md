# Priya Kapoor Design Consultancy - Next.js Website

A modern, sophisticated website for Priya Kapoor Design Consultancy, featuring sustainable green architecture design. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Design Features

### Color Scheme: Rifle Green
- **Primary**: `#414833` (Rifle Green)
- **Dark**: `#2A2F22` (Rifle Dark)
- **Light**: `#6B7359` (Rifle Light)
- **Lighter**: `#8A9178` (Rifle Lighter)

### Typography
- **Headings**: Antic Didone (serif)
- **Body**: Poppins (sans-serif)

### UI Components
1. **Background Boxes** - Interactive animated grid background on hero section
2. **Animated Tooltip** - Dynamic team member tooltips with spring animations
3. **Framer Motion Animations** - Smooth page transitions and scroll animations

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Output**: Static Export (`output: 'export'`)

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
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── ui/
│       ├── background-boxes.tsx    # Animated background
│       └── animated-tooltip.tsx    # Team tooltips
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Pages

### Home (/)
- Hero section with Background Boxes animation
- Services overview grid
- Featured projects showcase
- Stats section with animated gradient
- Call-to-action section

### About (/about)
- Company story and mission
- Core values presentation
- Team section with Animated Tooltips
- Credentials and achievements

### Services (/services)
- Detailed service offerings:
  - Interior Architecture
  - Landscape Architecture
  - Educational Spaces
  - Sustainable Architecture
- Design process workflow
- Call-to-action

### Portfolio (/portfolio)
- Project filtering by category
- Project showcase grid
- Detailed project information
- Stats display

### Contact (/contact)
- Contact information
- Interactive contact form
- Location details
- Business hours

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

This generates a static export in the `out/` directory.

### Preview Production Build

```bash
npm run start
```

## Business Information

**Company**: Priya Kapoor Design Consultancy

**Location**: Vasant Vihar, Delhi NCR, India

**Contact**:
- Phone: +91-11-46629681, +91-7036880159
- Email: contact@priyakapoordesi@yahoo.com

**Experience**: 23 years

**Projects Completed**: 112+

**Team Size**: 10 professionals

**Specializations**:
- Interior Architecture
- Landscape Architecture
- Educational Spaces
- Sustainable Architecture

## Design Philosophy

The website embodies the firm's commitment to:
- **Human-centric design** focused on user experience
- **Sustainable architecture** with environmental responsibility
- **Innovation** in design solutions
- **Excellence** in execution

## Customization

### Changing Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  rifle: {
    DEFAULT: '#414833',
    dark: '#2A2F22',
    light: '#6B7359',
    lighter: '#8A9178',
  },
}
```

### Adding New Pages

1. Create a new directory in `app/`
2. Add a `page.tsx` file
3. Update navigation in `components/Navbar.tsx`

### Modifying Animations

Animation settings are in individual components using Framer Motion. Adjust `initial`, `animate`, and `transition` props to customize.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Static site generation for optimal performance
- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Optimized fonts with Next.js Font optimization

## License

© 2025 Priya Kapoor Design Consultancy. All rights reserved.

## Support

For technical issues or questions about the website, please contact the development team.
