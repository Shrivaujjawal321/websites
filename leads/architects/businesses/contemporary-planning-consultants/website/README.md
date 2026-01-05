# Contemporary Planning Consultants - Next.js Website

A modern, professional website for Contemporary Planning Consultants built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Next.js 14** with App Router and TypeScript
- **Static Export** (`output: 'export'`) for easy deployment
- **Mauve/Dusty Purple** color scheme with custom design system
- **Typography**: Bitter (headings) + Cabin (body)
- **UI Components**: Vortex and Pulse Beams for visual interest
- **5 Pages**: Home, About, Services, Portfolio, Contact
- **Fully Responsive** design optimized for all devices
- **Framer Motion** animations for smooth interactions
- **Tailwind CSS** for utility-first styling

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Add project images to `public/images/`:
   - project-1.jpg
   - project-2.jpg
   - project-3.jpg
   - project-4.jpg

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

Build the static site:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The static files will be generated in the `out/` directory.

## Project Structure

```
.
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navbar.tsx         # Navigation component
│   ├── Footer.tsx         # Footer component
│   └── ui/                # UI components
│       ├── vortex.tsx     # Vortex animation
│       ├── pulse-beams.tsx# Pulse Beams animation
│       └── button.tsx     # Button component
├── lib/                   # Utility functions
│   └── utils.ts           # Utility helpers
├── public/                # Static assets
│   └── images/            # Project images
└── package.json           # Dependencies

```

## Color Scheme

The website uses a sophisticated Mauve/Dusty Purple color palette:

- Primary: `#795888` (mauve-700)
- Secondary: `#8f6d9f` (mauve-600)
- Accent: `#a889b5` (mauve-500)
- Background: `#faf8fb` (mauve-50)
- Text: Mauve-900 for headings, Mauve-600 for body

## Typography

- **Headings**: Bitter (serif) - Bold, elegant typography
- **Body**: Cabin (sans-serif) - Clean, readable text

## Deployment

The site can be deployed to any static hosting service:

### Vercel (Recommended)

```bash
vercel deploy
```

### Netlify

Drag and drop the `out/` folder to Netlify.

### GitHub Pages

1. Build the project
2. Push the `out/` folder to your repository
3. Enable GitHub Pages in repository settings

## Customization

### Colors

Edit `tailwind.config.ts` to modify the color scheme.

### Content

Update page content in respective files:
- Home: `app/page.tsx`
- About: `app/about/page.tsx`
- Services: `app/services/page.tsx`
- Portfolio: `app/portfolio/page.tsx`
- Contact: `app/contact/page.tsx`

### Images

Replace placeholder images in `public/images/` with your own project photos.

## Technologies

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Bitter, Cabin)

## License

© 2024 Contemporary Planning Consultants. All rights reserved.

## Contact

Contemporary Planning Consultants
- Email: info@contemporarypla.com
- Phone: +91-7036116069
- Location: Mayur Vihar, Delhi NCR
