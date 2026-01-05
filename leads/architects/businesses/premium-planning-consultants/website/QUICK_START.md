# Quick Start Guide - Premium Planning Consultants Website

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\premium-planning-consultants\website"
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

Visit: `http://localhost:3000`

### Step 3: Build for Production
```bash
npm run build
```

Static files will be in the `out/` directory.

---

## 📂 Project Structure

```
website/
├── app/                      # Next.js 14 App Router
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Home page (Background Boxes)
│   ├── globals.css          # Cadet Blue theme
│   ├── about/
│   │   └── page.tsx         # About (Background Paths)
│   ├── services/
│   │   └── page.tsx         # Services (Animated Grid)
│   ├── portfolio/
│   │   └── page.tsx         # Portfolio (Filterable)
│   └── contact/
│       └── page.tsx         # Contact (Form)
│
├── components/
│   ├── Navbar.tsx           # Responsive nav
│   ├── Footer.tsx           # Rich footer
│   └── ui/
│       ├── button.tsx
│       ├── background-boxes.tsx
│       ├── background-paths.tsx
│       └── animated-grid.tsx
│
├── lib/
│   └── utils.ts             # Utilities
│
└── public/                  # Static assets
```

---

## 🎨 Design System

### Colors (Cadet Blue)
```css
Primary:   #5F9EA0  rgb(95, 158, 160)
Dark:      #3D6E70  rgb(61, 110, 112)
Light:     #8FC4C6  rgb(143, 196, 198)
```

### Typography
```css
Headings:  font-heading (Eczar)
Body:      font-body (Cabin)
```

### Usage
```tsx
<h1 className="font-heading text-cadet-700">Heading</h1>
<p className="font-body text-cadet-600">Body text</p>
<button className="bg-cadet-600 hover:bg-cadet-700">Button</button>
```

---

## 🎭 UI Components Usage

### Background Boxes
```tsx
import { Boxes } from "@/components/ui/background-boxes";

<div className="relative">
  <Boxes />
  <div className="relative z-20">Your content</div>
</div>
```

### Background Paths
```tsx
import { BackgroundPaths } from "@/components/ui/background-paths";

<BackgroundPaths
  title="Your Title"
  subtitle="Your subtitle"
  showButton={true}
/>
```

### Animated Grid
```tsx
import { AnimatedGrid } from "@/components/ui/animated-grid";

<div className="relative">
  <AnimatedGrid />
  <div className="relative z-10">Your content</div>
</div>
```

---

## 📄 Pages Overview

| Page | Route | Features |
|------|-------|----------|
| Home | `/` | Hero, Services, Projects, Stats |
| About | `/about` | Story, Credentials, Values, Mission |
| Services | `/services` | 3 Services, Process, CTA |
| Portfolio | `/portfolio` | 9 Projects, Filters, Stats |
| Contact | `/contact` | Form, Info, Map |

---

## 🎯 Key Features

✅ **Responsive Design** - Mobile, tablet, desktop
✅ **Smooth Animations** - Framer Motion throughout
✅ **Three Unique Backgrounds** - Different on each page
✅ **Accessible** - WCAG compliant colors
✅ **TypeScript** - Type-safe code
✅ **Static Export** - Fast, secure hosting
✅ **Custom Theme** - Cadet Blue palette
✅ **Modern Stack** - Next.js 14 + Tailwind

---

## 🛠️ Available Scripts

```bash
npm run dev      # Development server (localhost:3000)
npm run build    # Build + export static site
npm run start    # Production server
npm run lint     # Run ESLint
```

---

## 📝 Customization Tips

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  cadet: {
    500: '#YOUR_COLOR',
    // ...
  }
}
```

### Change Fonts
Edit `app/layout.tsx`:
```typescript
import { YourFont } from "next/font/google";
```

### Add Pages
Create new folder in `app/`:
```
app/
└── your-page/
    └── page.tsx
```

### Modify Components
Edit files in `components/` and `components/ui/`

---

## 🌐 Deployment

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
```bash
npm run build
# Upload 'out' folder to Netlify
```

### Option 3: Any Static Host
```bash
npm run build
# Upload 'out' folder to your host
```

---

## 📞 Business Contact

**Premium Planning Consultants**
- 📍 Karol Bagh, Delhi NCR, India
- 📞 +91-11-66178643
- 📞 +91-8729605215
- 📧 contact@premiumplanning@rediffmail.com

---

## 📚 Documentation

- `README.md` - Full project documentation
- `IMPLEMENTATION_SUMMARY.md` - Detailed implementation
- `QUICK_START.md` - This file

---

## 🎉 Ready to Go!

Your website is fully configured and ready to deploy. Simply:
1. Install dependencies
2. Test locally
3. Build for production
4. Deploy!

**Happy Building! 🚀**
