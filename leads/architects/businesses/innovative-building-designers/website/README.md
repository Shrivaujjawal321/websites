# Innovative Building Designers - Website

Modern Next.js 14 website for Innovative Building Designers, an architecture firm based in Paschim Vihar, Delhi NCR.

## Features

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Custom UI components with Framer Motion
- Canvas Reveal Effect (hero section)
- Background Paths (about section)
- Pulse Beams (contact section)
- Responsive design
- Static export ready

## Design Specs

- **Primary Color**: Cerise (#de3163)
- **Secondary Color**: Cherry (#c41e3a)
- **Light Color**: #fdf5f7
- **Heading Font**: Yeseva One
- **Body Font**: Hind Madurai

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Build for Production

```bash
npm run build
```

This will generate a static export in the `out` directory.

## Project Structure

```
website/
├── app/                    # Next.js app router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── ui/               # UI components
│   ├── navbar.tsx        # Navigation
│   └── footer.tsx        # Footer
├── lib/                   # Utility functions
├── public/                # Static assets
└── [config files]
```

## Technologies

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js / React Three Fiber
- Radix UI
- Lucide React

## License

Private - All rights reserved by Innovative Building Designers
