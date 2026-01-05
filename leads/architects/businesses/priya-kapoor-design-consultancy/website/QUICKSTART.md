# Quick Start Guide

## Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

---

## Build for Production

```bash
npm run build
```

The static site will be generated in the `out/` directory.

---

## Project Structure

- `app/` - All pages and layouts
- `components/` - Reusable React components
- `lib/` - Utility functions
- `public/` - Static assets

---

## Key Pages

- **/** - Home page with hero and services
- **/about** - Company information and team
- **/services** - Detailed service offerings
- **/portfolio** - Project showcase with filtering
- **/contact** - Contact form and information

---

## Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  rifle: {
    DEFAULT: '#414833',
    dark: '#2A2F22',
    light: '#6B7359',
    lighter: '#8A9178',
  },
}
```

### Update Business Info
Edit contact information in:
- `components/Footer.tsx`
- `app/contact/page.tsx`

### Add New Page
1. Create folder in `app/`
2. Add `page.tsx` file
3. Update `components/Navbar.tsx`

---

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

---

## Need Help?

Check the full [README.md](./README.md) for detailed documentation.
