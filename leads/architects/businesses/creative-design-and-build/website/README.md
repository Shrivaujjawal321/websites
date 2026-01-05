# Creative Design & Build - Architecture Firm Website

A modern, elegant website for Creative Design & Build, a 17-year-old architecture firm specializing in Hospitality Design, Urban Planning, and Landscape Architecture.

## Design Features

### Color Scheme: Sage Green
- **Sage Palette**: Natural, calming green tones from #f6f8f6 to #2c352c
- **Cream Accent**: Warm neutrals from #fdfcfb to #746654
- Professional, nature-inspired aesthetic reflecting sustainable architecture values

### Typography
- **Headings**: Sorts Mill Goudy (elegant serif)
- **Body**: Assistant (clean, readable sans-serif)
- Responsive font scaling with clamp()

### UI Components
- **Canvas Reveal**: Directional reveal animations for content
- **Dotted Surface**: Subtle dotted background patterns
- **Animated Sections**: Scroll-triggered fade and slide animations
- **Project Cards**: Interactive hover effects with image zoom
- **Service Cards**: Clean, professional service presentations

## Tech Stack

- **Framework**: Next.js 14
- **TypeScript**: Full type safety
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Build**: Static export (output: 'export')

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── globals.css         # Global styles and Tailwind config
│   ├── page.tsx           # Homepage
│   ├── about/
│   │   └── page.tsx       # About page
│   ├── services/
│   │   └── page.tsx       # Services page
│   ├── portfolio/
│   │   └── page.tsx       # Portfolio page
│   └── contact/
│       └── page.tsx       # Contact page
├── components/
│   ├── Navbar.tsx         # Main navigation
│   ├── Footer.tsx         # Site footer
│   ├── CanvasReveal.tsx   # Canvas reveal animation
│   ├── DottedSurface.tsx  # Dotted background pattern
│   ├── AnimatedSection.tsx # Scroll animations
│   ├── ProjectCard.tsx    # Project showcase card
│   └── ServiceCard.tsx    # Service display card
└── public/
    └── images/            # Project and service images
```

## Pages

### 1. Home (`/`)
- Hero section with canvas reveal
- Services overview with interactive cards
- Featured projects grid
- Company statistics
- Client testimonial
- CTA sections

### 2. About (`/about`)
- Company story and history
- Design philosophy
- Mission and vision
- Timeline of milestones
- Credentials and awards
- Professional affiliations

### 3. Services (`/services`)
- Service overview
- Hospitality Design (detailed)
- Urban Planning (with process)
- Landscape Architecture
- Project approach
- Statistics

### 4. Portfolio (`/portfolio`)
- Project statistics
- Featured projects grid (8 projects)
- Project categories
- Design philosophy
- Category breakdowns

### 5. Contact (`/contact`)
- Contact form with validation
- Office information
- Business hours
- FAQ section
- Direct phone CTA

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the website directory:
```bash
cd website
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
```

This creates a static export in the `out/` directory ready for deployment.

## Image Setup

Add images to `public/images/` directory:

**Required Images:**
- project-1.jpg through project-8.jpg (Portfolio projects)
- service-hospitality.jpg
- service-urban.jpg
- service-landscape.jpg
- about-story.jpg

Recommended specifications:
- Format: JPG or WebP
- Dimensions: 1920x1080 or similar
- Optimized for web (< 500KB)

## SEO Features

- Semantic HTML structure
- Meta tags for all pages
- Open Graph tags
- Twitter Card support
- Schema.org markup (ArchitecturalFirm)
- Descriptive alt text
- Clean URL structure

## Performance Features

- Static export for fast loading
- Optimized animations with Framer Motion
- Lazy loading images
- Responsive design
- Custom scrollbar
- Smooth scroll behavior

## Customization

### Colors
Edit `tailwind.config.ts` to modify the sage and cream color palettes.

### Typography
Update font imports in `app/layout.tsx` and CSS variables in `app/globals.css`.

### Content
Edit individual page files in `app/` directory to update content.

### Components
Modify components in `components/` directory to customize UI elements.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

This static site can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply upload the contents of the `out/` directory after running `npm run build`.

## Contact Information

**Creative Design & Build**
- Location: Defence Colony, Delhi NCR
- Phone: +91-8788756958 | +91-11-97185644
- Email: contact@creativedesigna@yahoo.com
- Experience: 17 years
- Projects: 30+
- Team: 4 professionals

## Professional Details

- **Council of Architecture**: CA/92914/2015
- **IIA**: Associate Member (since 2013)
- **IIID**: Member (since 2019)
- **Awards**: JK AYA Designer 2019, A+D Spectrum Award 2019

## License

This website is created for Creative Design & Build. All rights reserved.

---

**Built with Next.js 14 | Designed with Sage Green aesthetic | Powered by Canvas Reveal & Dotted Surface components**
