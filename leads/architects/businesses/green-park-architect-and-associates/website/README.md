# Green Park Architect & Associates

A modern Next.js 14 website for Green Park Architect & Associates, a premier architectural firm based in Pitampura, Delhi NCR.

## Features

- Modern, responsive design with Pine Green / Forest color scheme
- Advanced UI components: Vortex hero, Background Paths, Animated Tooltips
- Typography: Montserrat (headings) + Source Sans Pro (body)
- Built with Next.js 14, TypeScript, and Tailwind CSS
- Optimized for static export

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
```

This will generate a static export in the `out` directory.

## Project Structure

```
website/
├── app/                    # Next.js app router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── ui/               # UI components (Vortex, etc.)
│   ├── navbar.tsx        # Navigation bar
│   └── footer.tsx        # Footer
├── lib/                   # Utility functions
│   └── utils.ts          # cn() helper
└── public/               # Static assets

```

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Color Scheme

- Primary (Pine Green): #01796f
- Forest Green: #228b22
- Light Background: #f0f7f5

## License

Copyright 2024 Green Park Architect & Associates. All rights reserved.
