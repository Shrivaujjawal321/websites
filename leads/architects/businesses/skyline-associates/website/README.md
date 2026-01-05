# Skyline Associates - Modern Architecture Website

A stunning Next.js 14 website for Skyline Associates, an award-winning architecture firm based in Pitampura, Delhi NCR. Built with cutting-edge UI components and a unique Iris Blue color scheme.

## 🎨 Design Features

### Color Scheme - Iris Blue
- **Primary**: `#5A4FCF` - Vibrant blue-purple
- **Dark**: `#3D3591` - Deep purple-blue
- **Light**: `#8179E0` - Light purple accents

### Typography
- **Headings**: Fahkwang - Bold, distinctive character
- **Body**: Nunito - Clean, highly readable

### Advanced UI Components
1. **Canvas Reveal Effect** - Interactive 3D dot matrix animations on portfolio cards
2. **Vortex Background** - Dynamic particle system for hero section
3. **Animated Grid Pattern** - Subtle geometric backgrounds throughout

## 🏗️ Project Structure

```
skyline-associates/website/
├── app/
│   ├── page.tsx                 # Homepage with Vortex hero
│   ├── about/
│   │   └── page.tsx            # Company story, mission, timeline
│   ├── services/
│   │   └── page.tsx            # Healthcare, Interior, Landscape services
│   ├── portfolio/
│   │   └── page.tsx            # Projects with Canvas Reveal cards
│   ├── contact/
│   │   └── page.tsx            # Contact form and info
│   ├── layout.tsx              # Root layout with metadata
│   └── globals.css             # Custom styles and animations
├── components/
│   ├── Navbar.tsx              # Responsive navigation
│   ├── Footer.tsx              # Professional footer
│   └── ui/
│       ├── canvas-reveal-effect.tsx  # 3D reveal animation
│       ├── vortex.tsx                # Particle vortex effect
│       └── animated-grid.tsx         # Grid pattern animation
├── lib/
│   └── utils.ts                # Utility functions
├── public/
│   └── assets/                 # Images and static files
├── next.config.js              # Static export configuration
├── tailwind.config.ts          # Custom theme configuration
└── package.json                # Dependencies
```

## 📦 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber
- **UI Components**: Custom-built with shadcn/ui patterns
- **Font Loading**: Google Fonts (Fahkwang, Nunito)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository and navigate to the website directory:
```bash
cd skyline-associates/website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

Generate a static export:
```bash
npm run build
```

The static files will be in the `out/` directory, ready for deployment.

## 📱 Pages Overview

### 1. Home (`/`)
- **Hero Section**: Vortex particle animation background
- **Stats**: 11+ years, 29+ projects, 7 team members, 4 awards
- **Services Preview**: Healthcare, Interior, Landscape architecture
- **Features**: Key differentiators with icons
- **Testimonial**: Client feedback section
- **CTA**: Schedule consultation

### 2. About (`/about`)
- **Story**: Company background and evolution
- **Mission & Vision**: Core values and goals
- **Design Philosophy**: Minimalist approach principles
- **Timeline**: 11-year journey with key milestones
- **Awards**: Industry recognition and achievements
- **Credentials**: CoA registration, IGBC, IIA, IIID memberships

### 3. Services (`/services`)
- **Service Cards**: Healthcare, Interior, Landscape with features
- **Process**: 5-step workflow visualization
- **Deliverables**: Comprehensive project outputs
- **Approach**: Client-centric methodology
- **Statistics**: Project breakdown by type

### 4. Portfolio (`/portfolio`)
- **Category Filter**: All, Healthcare, Residential, Commercial, Landscape
- **Project Cards**: Canvas Reveal effect on hover
- **Project Details**: Location, area, year, description
- **6 Featured Projects**: Modern Healthcare Complex, Luxury Villa, Corporate Office, Urban Park, Medical Clinic, Boutique Hotel
- **Impact Stats**: 29+ projects, 119,395 sq.ft, 11 years, 4 awards

### 5. Contact (`/contact`)
- **Contact Info**: Location, phone, email, hours
- **Project Form**: Name, email, phone, type, budget, location, details
- **Why Choose Us**: 6 key differentiators
- **Credentials Display**: Professional affiliations
- **Process Timeline**: 4-step journey from inquiry to kickoff
- **Map Placeholder**: Office location visualization

## 🎯 Business Information

### Skyline Associates
- **Founded**: 2013
- **Location**: Pitampura, Delhi NCR, India
- **Experience**: 11+ years
- **Projects**: 29+ completed (119,395 sq.ft)
- **Team**: 7 professionals
- **Registration**: Council of Architecture - CA/40084/2010

### Specializations
1. **Healthcare Architecture** - Hospitals, clinics, medical facilities
2. **Interior Architecture** - Residential and commercial interiors
3. **Landscape Architecture** - Gardens, urban parks, outdoor spaces

### Credentials & Awards
- **IGBC** Certified Professional Member (Since 2020)
- **IIA** Associate Member (Since 2017)
- **IIID** Member (Since 2015)
- **World Architecture Festival Award** Nominee (2023)
- **IIA Award** for Excellence in Architecture (2021)
- **HUDCO Design Award** (2018)

### Contact Details
- **Phone**: +91-11-83216915, +91-9892937075
- **Email**: info@skylineassociat.com
- **Address**: Pitampura, Delhi NCR, India
- **Hours**: Monday-Saturday, 9:00 AM - 7:00 PM

## 🎨 Design Principles Applied

Following the system message guidelines:

1. **Typography**: Character-rich Fahkwang for headings, readable Nunito for body
2. **Color**: Opinionated Iris Blue palette, high contrast, WCAG AA compliant
3. **Motion**: Purposeful animations - Vortex, Canvas Reveal, Grid patterns
4. **Backgrounds**: Layered gradients, animated patterns, depth through layering
5. **Brand Story**: Every design choice supports the architectural narrative
6. **Accessibility**: Proper contrast ratios, semantic HTML, keyboard navigation

## 🔧 Key Dependencies

```json
{
  "next": "^14.2.3",
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "framer-motion": "^11.0.8",
  "three": "^0.162.0",
  "@react-three/fiber": "^8.16.1",
  "simplex-noise": "^4.0.1",
  "lucide-react": "^0.356.0",
  "tailwindcss": "^3.4.1",
  "typescript": "^5.4.3"
}
```

## 📄 License

Copyright © 2024 Skyline Associates. All rights reserved.

## 🤝 Support

For inquiries about the website or architectural services:
- Email: info@skylineassociat.com
- Phone: +91-11-83216915

---

**Built with** ❤️ **using Next.js 14, TypeScript, and Tailwind CSS**
