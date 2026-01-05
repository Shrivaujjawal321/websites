# Premium Planning Consultants - Modern Next.js Website

A sophisticated, modern website for Premium Planning Consultants, an architectural firm specializing in Landscape Architecture, Healthcare Architecture, and Hospitality Design.

## 🎨 Design Features

### Color Scheme
- **Cadet Blue Theme**: Sophisticated blue-gray palette with cyan accents
  - Primary: #5F9EA0 (Cadet Blue)
  - Dark: #3D6E70
  - Light: #8FC4C6

### Typography
- **Headings**: Eczar (serif) - Bold, editorial style
- **Body**: Cabin (sans-serif) - Clean, readable

### UI Components
This website features three custom animated UI components:

1. **Background Boxes**: Interactive grid animation on the homepage hero section
2. **Background Paths**: Flowing SVG path animations on the About page
3. **Animated Grid**: Pulsing grid pattern on various pages

## 🚀 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom Cadet Blue theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Static Export**: Configured with `output: 'export'`

## 📁 Project Structure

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
│       ├── button.tsx      # Button component
│       ├── background-boxes.tsx
│       ├── background-paths.tsx
│       └── animated-grid.tsx
├── lib/
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## 🛠️ Installation & Setup

1. **Install Dependencies**:
```bash
npm install
```

2. **Run Development Server**:
```bash
npm run dev
```

3. **Build for Production**:
```bash
npm run build
```

4. **Export Static Site**:
```bash
npm run build
```
The static files will be in the `out` directory.

## 📄 Pages

### Home (`/`)
- Hero section with Background Boxes animation
- Services overview
- Featured projects
- Statistics section
- Call-to-action

### About (`/about`)
- Background Paths hero animation
- Company story and history
- Credentials and achievements
- Core values
- Mission and vision

### Services (`/services`)
- Animated Grid hero section
- Detailed service descriptions:
  - Landscape Architecture
  - Healthcare Architecture
  - Hospitality Design
- Project process overview

### Portfolio (`/portfolio`)
- Background Paths hero
- Filterable project gallery
- Project categories
- Statistics
- Call-to-action

### Contact (`/contact`)
- Animated Grid hero
- Contact form
- Contact information
- Office hours
- Location map placeholder

## 🎯 Key Features

- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Framer Motion for polished interactions
- **Modern UI**: Clean, sophisticated design with artistic direction
- **Accessible**: WCAG compliant color contrasts
- **Performance**: Optimized for fast loading
- **SEO Ready**: Meta tags and semantic HTML

## 📞 Business Information

**Premium Planning Consultants**
- **Location**: Karol Bagh, Delhi NCR, India
- **Phone**: +91-11-66178643, +91-8729605215
- **Email**: contact@premiumplanning@rediffmail.com
- **Experience**: 24 years
- **Projects**: 145+ completed
- **Team**: 3 professionals

### Services
1. Landscape Architecture
2. Healthcare Architecture
3. Hospitality Design

## 🎨 Design Philosophy

This website follows a bold, art-driven UI design philosophy:

- **Distinctive Visual Identity**: Unique Cadet Blue color scheme
- **Expressive Typography**: Editorial Eczar + Clean Cabin combination
- **Purposeful Motion**: Thoughtful animations that enhance storytelling
- **Layered Backgrounds**: Depth through animated components
- **Human-Centered**: Accessible, readable, and engaging

## 📝 Notes

- The website uses `output: 'export'` for static generation
- All images use Unsplash URLs as placeholders
- Forms are set up but need backend integration
- The design avoids generic "startup aesthetic" patterns
- Custom scrollbar and selection styles included

## 🚀 Deployment

This is a static Next.js application that can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

Simply run `npm run build` and deploy the `out` directory.

---

**Built with attention to detail and artistic direction** ✨
