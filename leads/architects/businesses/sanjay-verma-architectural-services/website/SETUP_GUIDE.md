# Quick Setup Guide
## Sanjay Verma Architectural Services Website

This is a quick-start guide to get the website running on your local machine.

## Prerequisites

Before you begin, ensure you have:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm**, **yarn**, or **pnpm** (comes with Node.js)
- A code editor (VS Code recommended)

## Installation Steps

### 1. Navigate to the Project Directory

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\sanjay-verma-architectural-services\website"
```

### 2. Install Dependencies

Choose one of the following:

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

This will install all required packages:
- Next.js 14.2.5
- React 18.3.1
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React (icons)
- And all other dependencies

**Installation time**: ~2-3 minutes depending on internet speed

### 3. Start Development Server

```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

### 4. Open in Browser

Once the server starts, open your browser and navigate to:

```
http://localhost:3000
```

You should see the home page with the Background Paths animation!

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (hot reload enabled) |
| `npm run build` | Build for production (creates static export) |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint for code quality |

## Project Structure Overview

```
website/
├── app/                    # Pages (Next.js App Router)
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # About page
│   ├── services/page.tsx  # Services page
│   ├── portfolio/page.tsx # Portfolio page
│   └── contact/page.tsx   # Contact page
├── components/            # Reusable components
│   ├── navbar.tsx         # Navigation
│   ├── footer.tsx         # Footer
│   └── ui/               # UI components
│       ├── background-paths.tsx
│       ├── vortex.tsx
│       └── button.tsx
├── public/               # Static assets
│   └── assets/images/    # Project images
└── package.json          # Dependencies
```

## Making Changes

### Editing Content

1. **Home Page**: Edit `app/page.tsx`
2. **About Page**: Edit `app/about/page.tsx`
3. **Services**: Edit `app/services/page.tsx`
4. **Portfolio**: Edit `app/portfolio/page.tsx`
5. **Contact**: Edit `app/contact/page.tsx`

### Changing Colors

Edit `tailwind.config.ts` to modify the Payne's Gray color scheme:

```typescript
colors: {
  payne: {
    primary: '#536878',  // Change this
    dark: '#354552',     // Change this
    light: '#7A94A8',    // Change this
    // ...
  }
}
```

### Adding Images

1. Place images in `public/assets/images/`
2. Reference in code: `/assets/images/your-image.png`

### Modifying Fonts

Fonts are configured in `app/layout.tsx`:
- **Neuton** (headings)
- **Chivo** (body text)

## Building for Production

### Create Static Export

```bash
npm run build
```

This creates a static website in the `/out` directory that can be:
- Uploaded to any web host
- Deployed to Netlify, Vercel, GitHub Pages
- Served with Nginx, Apache, etc.

### Test Production Build Locally

After building, you can test the production build:

```bash
# Install a simple HTTP server
npm install -g serve

# Serve the out directory
serve out
```

Then open `http://localhost:3000` to view the production build.

## Troubleshooting

### Port 3000 Already in Use

If port 3000 is occupied, you can use a different port:

```bash
npm run dev -- -p 3001
```

### Dependencies Won't Install

1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

### Build Errors

Make sure you have:
- Node.js 18 or higher
- All dependencies installed
- No syntax errors in code

### Images Not Loading

Check that:
- Images are in `public/assets/images/`
- Image paths start with `/assets/images/`
- File extensions match (case-sensitive)

## Common Tasks

### Update Business Information

1. Edit contact details in `components/footer.tsx`
2. Update phone/email in `app/contact/page.tsx`
3. Modify about text in `app/about/page.tsx`

### Add New Service

1. Edit `app/services/page.tsx`
2. Add new service object to the services array
3. Service will appear automatically

### Add New Project

1. Edit `app/portfolio/page.tsx`
2. Add new project to the projects array
3. Place project image in `public/assets/images/`

## Next Steps

1. ✅ Install dependencies
2. ✅ Run development server
3. ✅ View website in browser
4. 📝 Customize content
5. 🎨 Adjust colors/fonts if needed
6. 📸 Add your own images
7. 🚀 Build and deploy

## Need Help?

- **Documentation**: Check `README.md` for detailed info
- **Implementation Details**: See `IMPLEMENTATION_REPORT.md`
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/

## Deployment Options

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Netlify
1. Run `npm run build`
2. Upload `out` folder to Netlify
3. Configure redirects if needed

### Traditional Hosting
1. Run `npm run build`
2. Upload `out` folder contents via FTP
3. Point domain to the directory

---

**Happy Coding!** 🚀

If everything is working, you should see:
- Animated Background Paths on home page
- Smooth page transitions
- Responsive navigation
- Vortex effect on stats section
- All pages accessible and styled
