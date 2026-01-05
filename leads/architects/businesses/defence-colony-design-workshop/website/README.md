# Defence Colony Design Workshop

Modern Next.js 14 website for Defence Colony Design Workshop - an architectural firm based in Shahdara, Delhi NCR.

## Design Philosophy

This website embodies a sunset orange/apricot color scheme with sophisticated UI components including Canvas Reveal effects, Animated Grid Patterns, and Background Paths animations.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js / React Three Fiber
- shadcn/ui components

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build for Production

To create a static export:

```bash
npm run build
```

The static files will be generated in the `out` directory.

## Color Scheme

- Primary: #e8734a (Sunset Orange)
- Apricot: #f5b895
- Dark: #2d2926

## Typography

- Headings: Archivo
- Body: Open Sans

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── ui/               # UI components
│   ├── navbar.tsx        # Navigation
│   └── footer.tsx        # Footer
└── lib/                  # Utility functions
    └── utils.ts          # Helper functions
```

## License

Copyright © 2024 Defence Colony Design Workshop. All rights reserved.
