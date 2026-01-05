# Quick Start Guide - Nexus Architects Website

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\nexus-architects\website"
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to: **http://localhost:3000**

---

## 📋 Common Commands

### Development
```bash
# Start development server
npm run dev

# Start on different port
npm run dev -- -p 3001
```

### Production
```bash
# Build for production (creates /out directory)
npm run build

# Preview production build
npm start
```

### Code Quality
```bash
# Run linter
npm run lint

# Fix linting issues
npm run lint -- --fix
```

---

## 🗂️ Project Structure

```
website/
├── app/              # Pages (Home, About, Services, Portfolio, Contact)
├── components/       # Reusable components (Navbar, Footer, UI)
├── lib/              # Utilities
├── public/           # Static files (images, etc.)
└── Configuration files
```

---

## 🎨 Design Customization

### Change Primary Color
Edit `tailwind.config.ts`:
```typescript
malachite: {
  500: '#0BDA51',  // Change this
}
```

### Change Fonts
Edit `app/layout.tsx`:
```typescript
const playfair = Playfair_Display({ ... })
const sourceSans = Source_Sans_3({ ... })
```

---

## 📄 Page URLs

- Home: `/`
- About: `/about/`
- Services: `/services/`
- Portfolio: `/portfolio/`
- Contact: `/contact/`

---

## 🎯 What's Included

✅ 5 fully designed pages
✅ 3 advanced UI components (Vortex, Canvas Reveal, Icon Cloud)
✅ Responsive navigation
✅ Contact form
✅ Malachite Green theme
✅ Framer Motion animations
✅ TypeScript
✅ Tailwind CSS

---

## 🆘 Troubleshooting

### Dependencies won't install?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

### Build errors?
1. Check all imports
2. Ensure TypeScript is properly configured
3. Run `npm run lint`

---

## 📚 Documentation

- **README.md** - Project overview
- **SETUP_GUIDE.md** - Detailed setup instructions
- **PROJECT_REPORT.md** - Full implementation details
- **IMPLEMENTATION_SUMMARY.md** - Complete feature list

---

## 🔗 Quick Links

**Development**
- Local: http://localhost:3000
- Docs: http://localhost:3000 (after running dev)

**Resources**
- Next.js: https://nextjs.org/docs
- Tailwind: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion

---

**Ready to build? Run `npm install` and then `npm run dev`**
