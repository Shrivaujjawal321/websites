# Karan Mehta Interior Architects - Website

A modern, production-ready Next.js 14 website for Karan Mehta Interior Architects, featuring stunning UI components and Azure/Sky color scheme.

## Design Philosophy

This website follows a bold, art-driven UI design philosophy with:
- **Typography**: Bree Serif for headings, Muli for body text
- **Color Scheme**: Azure (#007fff) primary, Sky (#87ceeb), Dark (#0a1929)
- **Components**:
  - Background Paths (Hero sections)
  - Animated Grid Pattern (Services)
  - Dotted Surface (Portfolio)

## Business Information

- **Name**: Karan Mehta Interior Architects
- **Location**: Defence Colony, Delhi NCR, India
- **Experience**: 11 years
- **Projects Completed**: 56+
- **Team Size**: 9 professionals
- **Tagline**: Timeless architecture rooted in contextual sensitivity

### Services

1. Interior Architecture
2. Landscape Architecture
3. Heritage Conservation
4. Commercial Spaces

### Contact

- **Phone**: +91-11-37235692, +91-7094824221
- **Email**: contact@karanmehtainter@outlook.com
- **Hours**: Mon-Fri: 10AM - 6PM, Sat: 10AM - 2PM

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js (for Dotted Surface)
- **Icons**: Lucide React
- **Theme**: next-themes (light/dark mode)

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with Navbar & Footer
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
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   ├── theme-provider.tsx  # Theme provider
│   └── ui/
│       ├── button.tsx              # Button component
│       ├── background-paths.tsx    # Animated background paths
│       ├── animated-grid-pattern.tsx # Animated grid
│       └── dotted-surface.tsx      # 3D dotted surface
├── lib/
│   └── utils.ts            # Utility functions (cn)
├── public/                 # Static assets
├── package.json
├── next.config.js          # Next.js config (output: 'export')
├── tailwind.config.ts      # Tailwind config with custom colors
└── tsconfig.json           # TypeScript config
```

## Features

### Home Page
- Animated hero section with Background Paths component
- Services grid with Animated Grid Pattern
- Featured projects showcase
- Statistics section
- Call-to-action section

### About Page
- Company story and mission
- Values and credentials
- Team information
- Animated grid background

### Services Page
- Detailed service descriptions
- Deliverables and features for each service
- Process workflow
- Call-to-action

### Portfolio Page
- Project filtering by category
- 3D Dotted Surface background
- Project grid with hover effects
- Statistics showcase

### Contact Page
- Contact information cards
- Contact form
- Business hours
- Location map placeholder

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

3. **Build for Production**
   ```bash
   npm run build
   ```
   This creates a static export in the `out/` directory

4. **Preview Production Build**
   ```bash
   npm run start
   ```

## Deployment

The website is configured with `output: 'export'` in `next.config.js`, making it suitable for static hosting on:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting provider

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme:
```typescript
colors: {
  azure: { ... },
  sky: { ... },
  dark: { ... },
}
```

### Fonts
The website uses Google Fonts (Bree Serif and Muli). These are configured in `app/layout.tsx`.

### Content
- Update business information in page components
- Replace placeholder images with actual project photos
- Modify contact information in `components/footer.tsx` and `app/contact/page.tsx`

## Performance Optimizations

- Static site generation (SSG)
- Optimized images with Next.js Image component
- CSS-in-JS with Tailwind for minimal bundle size
- Code splitting by route
- Lazy loading for heavy components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Karan Mehta Interior Architects. All rights reserved.
