# Quick Start Guide

## Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd website
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 3: Build for Production
```bash
npm run build
```

The static site will be generated in the `out/` directory.

---

## Project Structure at a Glance

```
website/
├── app/                    # Pages (Next.js 14 App Router)
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── portfolio/         # Portfolio page
│   └── contact/           # Contact page
│
├── components/            # Reusable components
│   ├── Navbar.tsx        # Navigation
│   ├── Footer.tsx        # Footer
│   └── ui/               # UI components
│
├── public/images/        # Add your images here
│   ├── projects/         # Portfolio images
│   └── team/             # Team photos
│
└── Configuration files
```

---

## Adding Your Images

### Required Images:

**Portfolio Projects** (6 images):
- `public/images/projects/project-1.jpg` through `project-6.jpg`
- Size: 1200x800px

**Team Members** (3 images):
- `public/images/team/team-1.jpg` through `team-3.jpg`
- Size: 400x400px (square)

---

## Customizing Content

### Edit Homepage
File: `app/page.tsx`

### Edit About Page
File: `app/about/page.tsx`

### Edit Services
File: `app/services/page.tsx`

### Edit Portfolio
File: `app/portfolio/page.tsx`

### Edit Contact
File: `app/contact/page.tsx`

---

## Customizing Colors

Edit: `tailwind.config.ts`

Current theme: **AUBERGINE/EGGPLANT**

```typescript
colors: {
  aubergine: {
    50: '#faf5f9',
    // ... through ...
    950: '#35162d',
  },
}
```

---

## Customizing Fonts

Edit: `app/layout.tsx`

Current fonts:
- **Headings**: Alegreya (serif)
- **Body**: Quattrocento Sans (sans-serif)

---

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Preview production build
- `npm run lint` - Run ESLint

---

## Deployment

### Deploy to Vercel (Recommended)
1. Push to GitHub
2. Import to Vercel
3. Deploy automatically

### Deploy to Netlify
1. Build: `npm run build`
2. Publish directory: `out`
3. Deploy

### Deploy to GitHub Pages
1. Build: `npm run build`
2. Push `out/` directory to gh-pages branch

---

## Need Help?

See `README.md` for detailed documentation.
See `IMPLEMENTATION_REPORT.md` for technical details.

---

## Contact

**Deepa Agarwal Construction Consultants**
- Email: info@deepaagarwalcon.com
- Phone: +91-9878787639
- Location: Model Town, Delhi NCR

---

**Built with Next.js 14 + Tailwind CSS + Framer Motion**
