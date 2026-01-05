# Matrix Associates Website - Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```
This installs all required packages including Next.js, React, Framer Motion, Three.js, and Tailwind CSS.

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```
Creates optimized static files in the `out/` directory ready for deployment.

## What You Get

### Pages
- **Home** (`/`) - Vortex hero with company stats
- **About** (`/about`) - Company story and values
- **Services** (`/services`) - Interactive service cards with Canvas Reveal
- **Portfolio** (`/portfolio`) - 8 featured projects with Animated Grid
- **Contact** (`/contact`) - Contact form and business information

### Features
- Responsive design for all devices
- Modern UI with purple/indigo color scheme
- Smooth animations with Framer Motion
- Advanced particle effects and 3D canvas
- Accessible and SEO-friendly
- Static site export ready for hosting

## Design System

### Colors
- Primary: #4b0082 (Indigo)
- Secondary: #6a5acd (Slate Blue)
- Light: #f5f0fa

### Fonts
- Headings: Oswald
- Body: Questrial

### Key Components
- Vortex (Hero particle effect)
- Canvas Reveal (Service cards)
- Animated Grid Pattern (Portfolio)

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Home
│   ├── about/page.tsx     # About
│   ├── services/page.tsx  # Services
│   ├── portfolio/page.tsx # Portfolio
│   └── contact/page.tsx   # Contact
├── components/            # Reusable components
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── ui/               # Advanced UI components
├── lib/                  # Utilities
└── public/              # Static assets

```

## Business Info

- **Company**: Matrix Associates
- **Location**: Greater Kailash, Delhi NCR
- **Phone**: +91-11-40841124
- **Email**: contact@matrixassociate@rediffmail.com
- **Experience**: 23 years
- **Projects**: 65+ completed

## Next Steps

1. **Add Images**: Place project images in `public/` directory
2. **Customize Content**: Edit page content in `app/` directory
3. **Update Contact Info**: Modify contact details in footer and contact page
4. **Deploy**: Upload `out/` folder to any static hosting service

## Support

For questions or issues, contact:
- Technical: See PROJECT_SUMMARY.md
- Business: +91-11-40841124

---

**Ready to launch!** The website is production-ready and optimized for performance.
