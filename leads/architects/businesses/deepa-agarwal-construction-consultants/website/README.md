# Deepa Agarwal Construction Consultants Website

A modern, responsive Next.js 14 website for Deepa Agarwal Construction Consultants featuring an AUBERGINE/EGGPLANT color scheme with Alegreya and Quattrocento Sans typography.

## Features

- **Next.js 14** with TypeScript
- **Static Export** (output: 'export')
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Custom Components**:
  - Background Boxes - Interactive animated grid background
  - Animated Tooltip - Hover tooltips for team members
- **Responsive Design** - Mobile-first approach
- **5 Pages**:
  - Home (/)
  - About (/about/)
  - Services (/services/)
  - Portfolio (/portfolio/)
  - Contact (/contact/)

## Color Scheme

The website uses a sophisticated AUBERGINE/EGGPLANT color palette:

- **Aubergine**: Primary brand color (50-950 scale)
- **Eggplant**: Deep purple accent (#614051)
- **Plum**: Mid-tone purple (#9b7fa6)
- **Mauve**: Light purple accent (#d4c5d9)

## Typography

- **Headings**: Alegreya (serif)
- **Body**: Quattrocento Sans (sans-serif)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
```

This creates an optimized static export in the `out/` directory.

### Preview Production Build

```bash
npm run start
```

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Homepage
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
│       ├── background-boxes.tsx    # Background animation
│       └── animated-tooltip.tsx    # Tooltip component
├── lib/
│   └── utils.ts            # Utility functions
├── public/
│   └── images/             # Image assets
└── tailwind.config.ts      # Tailwind configuration
```

## Adding Images

Add your images to the `public/images/` directory:

### Required Images:

**Projects** (for Portfolio page):
- `public/images/projects/project-1.jpg`
- `public/images/projects/project-2.jpg`
- `public/images/projects/project-3.jpg`
- `public/images/projects/project-4.jpg`
- `public/images/projects/project-5.jpg`
- `public/images/projects/project-6.jpg`

**Team Members** (for Homepage):
- `public/images/team/team-1.jpg`
- `public/images/team/team-2.jpg`
- `public/images/team/team-3.jpg`

### Recommended Image Sizes:
- Project images: 1200x800px
- Team member photos: 400x400px (square)

## Design Components

### Background Boxes
Interactive grid background with hover effects used on the homepage hero section.

```tsx
import { BackgroundBoxes } from '@/components/ui/background-boxes';

<BackgroundBoxes />
```

### Animated Tooltip
Hover tooltips for team members with spring animations.

```tsx
import { AnimatedTooltip } from '@/components/ui/animated-tooltip';

<AnimatedTooltip items={teamMembers} />
```

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette.

### Typography
Modify font imports in `app/layout.tsx` to use different Google Fonts.

### Content
Update page content in respective `page.tsx` files in the `app/` directory.

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Three.js** - 3D graphics (for Background Boxes)
- **@react-three/fiber** - React renderer for Three.js

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Deepa Agarwal Construction Consultants. All rights reserved.

## Contact

For support or inquiries:
- Email: info@deepaagarwalcon.com
- Phone: +91-9878787639
- Location: Model Town, Delhi NCR

---

Built with Next.js 14 and Tailwind CSS
