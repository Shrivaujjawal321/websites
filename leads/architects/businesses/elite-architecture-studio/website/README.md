# Elite Architecture Studio - Modern Next.js Website

A stunning, production-ready website for Elite Architecture Studio built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Design Philosophy

This website embodies bold, intentional, and deeply human design principles with:

- **Distinctive Typography**: Fraunces for headings (serif elegance) and Public Sans for body text
- **Copper/Bronze Color Scheme**: Sophisticated palette (#b87333 primary, #cd7f32 bronze, #1c1917 dark)
- **Premium Animations**: Three custom UI components with purposeful motion
- **Neo-Classical Architecture**: Context-aware design that tells a story

## Features

### Pages
- **Home** (`/`) - Hero with Background Boxes animation, services overview, featured projects, testimonials
- **About** (`/about`) - Background Paths animation, company story, philosophy, awards, credentials
- **Services** (`/services`) - Detailed service pages with process visualization
- **Portfolio** (`/portfolio`) - Filterable project gallery with 12 showcase projects
- **Contact** (`/contact`) - Pulse Beams animation, contact form, location info, FAQs

### Custom UI Components
1. **Background Boxes** - Interactive grid animation for hero section
2. **Background Paths** - Flowing SVG path animation for about page
3. **Pulse Beams** - Animated connection beams for contact page

### Technical Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom copper/bronze theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Components**: Shadcn-inspired Button component
- **Export**: Static site generation (`output: 'export'`)

## Project Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout with fonts and navigation
│   ├── globals.css         # Global styles and CSS variables
│   ├── page.tsx            # Home page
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
│   └── ui/
│       ├── background-boxes.tsx    # Animated grid background
│       ├── background-paths.tsx    # Flowing path animations
│       ├── pulse-beams.tsx         # Connection beam animations
│       └── button.tsx              # Reusable button component
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind configuration
├── next.config.js          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# or
yarn install

# or
pnpm install
```

### Development

```bash
# Run development server
npm run dev

# or
yarn dev

# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
# Build static site
npm run build

# or
yarn build

# or
pnpm build
```

The static files will be generated in the `out/` directory.

### Preview Production Build

```bash
# Serve the static build locally
npx serve out

# or
npm start
```

## Business Information

**Elite Architecture Studio**
- **Location**: Nehru Place, Delhi NCR, India
- **Experience**: 21+ years
- **Projects**: 40+ completed projects
- **Team**: 6 professionals including 5 licensed architects
- **Specializations**: Commercial Spaces, Landscape Architecture, Hospitality Design, Heritage Conservation

**Contact**
- Phone: +91-11-96116044
- Mobile: +91-8875293486
- Email: contact@elitearchitectu@rediffmail.com
- COA Registration: CA/53294/2005

**Professional Affiliations**
- IIA (Indian Institute of Architects) - Associate Member since 2012
- IIID (Institute of Indian Interior Designers) - Member since 2020
- IGBC (Indian Green Building Council) - Certified Professional since 2017

## Color Palette

```css
/* Copper */
--copper: #b87333
--copper-light: #d47e48
--copper-lighter: #e8be9b

/* Bronze */
--bronze: #cd7f32
--bronze-light: #d67f48
--bronze-lighter: #e9be9b

/* Dark */
--dark: #1c1917
--dark-800: #4c4744
--dark-600: #6c635e
```

## Typography

- **Headings**: Fraunces (Google Fonts) - Elegant serif with personality
- **Body**: Public Sans (Google Fonts) - Clean, readable sans-serif

## Key Features

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1400px)

### Performance
- Static site generation for optimal loading
- Image optimization ready (unoptimized for static export)
- CSS-in-JS with Tailwind for minimal bundle size

### Accessibility
- WCAG AA compliant color contrasts
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly

### SEO Ready
- Meta tags configured
- OpenGraph support
- Semantic structure
- Fast loading times

## Customization

### Changing Colors

Edit `tailwind.config.ts` to modify the color palette:

```typescript
colors: {
  copper: {
    DEFAULT: "#your-color",
    // ... other shades
  },
}
```

### Adding New Pages

1. Create a new directory in `app/`
2. Add a `page.tsx` file
3. Update navigation in `components/navbar.tsx`

### Modifying Animations

Animation configurations are in the component files:
- `components/ui/background-boxes.tsx`
- `components/ui/background-paths.tsx`
- `components/ui/pulse-beams.tsx`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private project for Elite Architecture Studio.

## Credits

- Design Philosophy: Art-driven UI principles
- Animations: Framer Motion
- Icons: Lucide React
- Images: Unsplash (placeholder images)

---

Built with excellence by following intentional, human-centered design principles.
