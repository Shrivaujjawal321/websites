# Quick Start Guide - Sanjay Malhotra Urban Designers Website

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Code editor (VS Code recommended)

### Installation Steps

1. **Navigate to the project directory**
   ```bash
   cd website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🎨 Design Highlights

### Color Scheme: Palatinate Blue
- **Primary**: #273BE2 (Bold royal blue)
- **Dark**: #1A2899 (Deep blue)
- **Light**: #5C6EF0 (Bright accent blue)

### Typography
- **Headings**: Philosopher (Artistic, distinctive)
- **Body**: Exo 2 (Modern, readable)

### Special Components
1. **Vortex** - Animated particle hero (Home page)
2. **Background Boxes** - Interactive grid (About page)
3. **Pulse Beams** - Animated connections (Portfolio page)

## 📄 Page Structure

```
/ (Home)           - Full-screen Vortex animation hero
/about             - Background Boxes with company story
/services          - Comprehensive service offerings
/portfolio         - Pulse Beams with project showcase
/contact           - Contact form and information
```

## 🔧 Configuration Files

- `next.config.js` - Next.js configuration with static export
- `tailwind.config.ts` - Custom palatinate theme
- `tsconfig.json` - TypeScript configuration
- `package.json` - Dependencies and scripts

## 📁 Project Structure

```
website/
├── app/                    # Pages (Next.js App Router)
│   ├── page.tsx           # Home
│   ├── about/page.tsx     # About
│   ├── services/page.tsx  # Services
│   ├── portfolio/page.tsx # Portfolio
│   ├── contact/page.tsx   # Contact
│   └── layout.tsx         # Root layout
├── components/
│   ├── ui/               # Advanced components
│   ├── Navbar.tsx        # Navigation
│   └── Footer.tsx        # Footer
├── lib/
│   └── utils.ts          # Utilities
└── public/               # Static assets
```

## 🌟 Key Features

✅ Next.js 14 with App Router
✅ TypeScript for type safety
✅ Tailwind CSS with custom theme
✅ Framer Motion animations
✅ Fully responsive design
✅ Static site generation
✅ SEO optimized
✅ Accessibility compliant (WCAG AA)

## 🚢 Building for Production

1. **Build the static site**
   ```bash
   npm run build
   ```

2. **Test the production build**
   ```bash
   npm start
   ```

3. **Deploy**
   The `out` directory contains the complete static site.
   Upload to any static hosting service:
   - Vercel
   - Netlify
   - AWS S3
   - GitHub Pages
   - Any web server

## 🎯 Customization Quick Tips

### Change Colors
Edit `tailwind.config.ts`:
```typescript
palatinate: {
  DEFAULT: '#273BE2', // Your primary color
  // ... other shades
}
```

### Update Content
Edit page files in `app/`:
- `app/page.tsx` - Home content
- `app/about/page.tsx` - About content
- `app/services/page.tsx` - Services
- `app/portfolio/page.tsx` - Projects
- `app/contact/page.tsx` - Contact info

### Modify Components
- `components/Navbar.tsx` - Navigation links
- `components/Footer.tsx` - Footer content

## 📚 Documentation

- `README.md` - Project overview
- `IMPLEMENTATION_GUIDE.md` - Detailed implementation guide
- `PROJECT_SUMMARY.md` - Complete project summary
- `QUICK_START.md` - This file

## ⚡ Performance Tips

- All pages are statically generated
- Fonts are optimized via next/font
- Animations use hardware acceleration
- Code is automatically split per route

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill
```

### Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Dependencies not installing
```bash
# Use legacy peer deps
npm install --legacy-peer-deps
```

## 📞 Support

For questions or issues:
1. Check the documentation files
2. Review Next.js 14 documentation
3. Check Tailwind CSS documentation
4. Review Framer Motion docs

## ✨ What Makes This Special

This website stands out because:
- **Unique Design**: Not generic, bold palatinate blue theme
- **Advanced Animations**: Vortex, Background Boxes, Pulse Beams
- **Modern Typography**: Philosopher + Exo 2 (not boring Inter/Roboto)
- **Professional**: Premium feel appropriate for urban design firm
- **Performant**: Static generation with smooth animations
- **Accessible**: WCAG AA compliant colors and semantics

## 🎨 Brand Guidelines

### Do's
✅ Use palatinate blue consistently
✅ Maintain typography hierarchy (Philosopher headings, Exo 2 body)
✅ Keep animations smooth and purposeful
✅ Ensure high contrast for readability
✅ Test on mobile devices

### Don'ts
❌ Don't use generic blue (#0000FF)
❌ Don't mix in purple or other brand colors
❌ Don't use system fonts without intention
❌ Don't add excessive animations
❌ Don't compromise accessibility

## 🚀 Next Steps After Setup

1. **Test all pages** - Click through entire site
2. **Check responsive design** - Test on mobile
3. **Review content** - Update placeholder text
4. **Add images** - Replace project placeholders
5. **Update contact info** - Add real contact details
6. **Connect form** - Set up form submission
7. **Add analytics** - Google Analytics/Plausible
8. **Deploy** - Push to production

---

**Ready to launch!** 🎉

Your modern Next.js 14 website for Sanjay Malhotra Urban Designers is complete and ready for deployment.
