# Quick Start Guide - Greater Kailash Design Workshop Website

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\greater-kailash-design-workshop\website"
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the site.

### 3. Build for Production
```bash
npm run build
```
Static site will be generated in the `out/` directory.

---

## 📋 What's Included

### Pages
- **/** - Homepage with Background Boxes animation
- **/about** - Company story with Pulse Beams animation
- **/services** - Service details and process
- **/portfolio** - Project showcase with Animated Grid Pattern
- **/contact** - Contact form and information

### Components
- **Background Boxes** - Interactive grid animation (hero)
- **Pulse Beams** - SVG animated beams (about)
- **Animated Grid Pattern** - Dynamic grid overlay (portfolio)
- **Navbar** - Responsive navigation with mobile menu
- **Footer** - Contact info and links

### Design System
- **Colors**: Mustard (#ffdb58), Ochre (#cc7722), Dark (#2a2517)
- **Fonts**: Lexend (headings), DM Sans (body)
- **Framework**: Next.js 14 + TypeScript + Tailwind CSS

---

## 🎨 Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  mustard: { 500: '#YOUR_COLOR' },
  ochre: { 500: '#YOUR_COLOR' },
  // ...
}
```

### Update Content
All content is in page files:
- `app/page.tsx` - Homepage
- `app/about/page.tsx` - About page
- `app/services/page.tsx` - Services
- `app/portfolio/page.tsx` - Portfolio
- `app/contact/page.tsx` - Contact

### Add Images
Place images in `public/` directory and reference them:
```tsx
<img src="/your-image.jpg" alt="Description" />
```

---

## 🌐 Deployment

### Option 1: Netlify
1. Build: `npm run build`
2. Drag the `out/` folder to Netlify

### Option 2: Vercel
1. Push to GitHub
2. Import repository in Vercel
3. Deploy automatically

### Option 3: GitHub Pages
1. Build: `npm run build`
2. Push `out/` directory to gh-pages branch

---

## 📱 Responsive Design

The site is fully responsive:
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

Test responsiveness using browser DevTools.

---

## ✨ Features

- ✅ Animated UI components
- ✅ Mobile-responsive
- ✅ Contact form with validation
- ✅ SEO optimized
- ✅ Accessible (WCAG AA)
- ✅ Static export ready
- ✅ Professional design

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React

---

## 📞 Business Info

**Greater Kailash Design Workshop**
- Defence Colony, Delhi NCR
- 16+ years experience
- 67+ projects completed
- Phone: +91-8791243760
- Email: contact@greaterkailashd@hotmail.com

---

## 🔧 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 📖 Documentation

See `README.md` for full documentation.
See `IMPLEMENTATION_REPORT.md` for technical details.

---

## ⚡ Pro Tips

1. **Test locally** before deploying
2. **Add real images** to public folder
3. **Connect contact form** to email service
4. **Enable analytics** for tracking
5. **Optimize images** for web

---

**Ready to launch?** Follow the deployment steps above! 🚀
