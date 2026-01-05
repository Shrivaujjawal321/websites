# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```
This creates a static export in the `/out` folder ready for deployment.

## 📁 What's Included

### Pages
- **/** - Home page with Vortex hero, stats, services, and testimonials
- **/about** - Company story, philosophy, milestones, and credentials
- **/services** - Educational and Commercial Spaces service details
- **/portfolio** - Filterable project gallery with 8 featured projects
- **/contact** - Contact form, info, and FAQs

### UI Components
- **Background Boxes** - Interactive grid with Zomp-themed hover effects
- **Vortex** - Particle animation system for hero sections
- **Animated Grid** - Dynamic grid pattern with animated dots
- **Navbar** - Responsive navigation with scroll effects
- **Footer** - Comprehensive footer with contact and links

### Design System
- **Colors**: Zomp (#39A78E) with 9-shade palette
- **Fonts**: Crimson Pro (headings) + Red Hat Display (body)
- **Animations**: Framer Motion with purposeful transitions

## 🎨 Customization

### Update Colors
Edit `tailwind.config.ts` to change the color scheme.

### Update Content
- **Business Info**: Edit page files in `app/` folder
- **Contact Details**: Update `components/Footer.tsx` and `app/contact/page.tsx`
- **Projects**: Modify `projects` array in `app/portfolio/page.tsx`

### Add Pages
Create new folders in `app/` directory following Next.js App Router conventions.

## 📦 Dependencies
- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React (icons)
- Simplex Noise (for Vortex)

## 🌐 Deployment

### Static Hosting (Recommended)
1. Run `npm run build`
2. Deploy the `/out` folder to:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting service

### Environment
- Node.js 18+
- Modern browsers (Chrome, Firefox, Safari, Edge)

## 📝 Business Info
- **Firm**: Ritu Sharma Construction Consultants
- **Location**: Preet Vihar, Delhi NCR
- **Phone**: +91-9886755841
- **Email**: contact@ritusharmaconst@rediffmail.com
- **Experience**: 16+ years | 122+ projects

## 🎯 Key Features
✅ Static site generation (SSG)
✅ Fully responsive design
✅ TypeScript for type safety
✅ Smooth animations with Framer Motion
✅ Custom UI components
✅ SEO-friendly structure
✅ Performance optimized

## 📚 Documentation
- See `README.md` for full documentation
- See `IMPLEMENTATION_REPORT.md` for technical details

---

**Ready to deploy?** Run `npm run build` and upload the `/out` folder!
