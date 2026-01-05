# Premium Planning Studio - Modern Website

A sophisticated Next.js 14 website for Premium Planning Studio, an architecture firm based in Vasant Kunj specializing in sustainable design.

## Features

- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Unique Design**: Xanadu color theme with Cardo and Quicksand fonts
- **Advanced UI Components**:
  - Vortex animated hero section
  - Animated Grid Pattern backgrounds
  - Animated Tooltips for team members
- **Responsive Design**: Mobile-first approach ensuring perfect display on all devices
- **Static Export**: Optimized for deployment with `output: 'export'`
- **Smooth Animations**: Powered by Framer Motion
- **SEO Optimized**: Proper meta tags and semantic HTML

## Color Scheme

The website uses a sophisticated Xanadu color palette:

- **Primary**: #738678 (Xanadu)
- **Dark**: #4A5A4F
- **Light Accents**: #A3B5A8

## Typography

- **Headings**: Cardo (serif)
- **Body**: Quicksand (sans-serif)

## Pages

1. **Home** (`/`) - Vortex hero, services overview, stats, and CTA
2. **About** (`/about`) - Company story, values, mission & vision
3. **Services** (`/services`) - Detailed service offerings with Animated Grid Pattern
4. **Portfolio** (`/portfolio`) - Project showcase with image galleries
5. **Contact** (`/contact`) - Contact form, info, and team with Animated Tooltips

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
```

This will create a static export in the `out` folder ready for deployment.

## Project Structure

```
premium-planning-studio/
├── app/
│   ├── about/
│   ├── contact/
│   ├── portfolio/
│   ├── services/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── vortex.tsx
│   │   ├── animated-tooltip.tsx
│   │   └── animated-grid-pattern.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/
│   └── utils.ts
├── public/
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Technologies Used

- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- Simplex Noise
- Lucide React (icons)

## Contact Information

**Premium Planning Studio**
- Location: Vasant Kunj, Delhi NCR, India
- Phone: +91-7035595667, +91-11-47721079
- Email: info@premiumplanning.com
- Experience: 17+ years

## License

© 2025 Premium Planning Studio. All rights reserved.
