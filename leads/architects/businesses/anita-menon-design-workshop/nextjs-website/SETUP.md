# Setup Instructions

## Quick Start

### 1. Copy Images
You need to manually copy the images from the old website to the new one:

**Source**: `E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\anita-menon-design-workshop\website\assets\images\`

**Destination**: `E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\anita-menon-design-workshop\nextjs-website\public\images\`

Copy all files:
- hero-bg.png
- project-1.png
- project-2.png
- project-3.png
- project-4.png
- about-hero.png
- cta-bg.png

### 2. Install Dependencies
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\anita-menon-design-workshop\nextjs-website"
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 4. Build for Production
```bash
npm run build
```

This will create a static export in the `out/` directory that can be deployed to any static hosting service.

## Troubleshooting

### Images Not Showing
- Verify images are in `public/images/` directory
- Check image file names match exactly (case-sensitive)
- Ensure images have proper permissions

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version (should be 18 or higher)
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

### TypeScript Errors
- Run `npm run lint` to check for issues
- Ensure TypeScript version is compatible

## Deployment

The site is configured for static export. After building, deploy the `out/` directory to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## Environment

- Node.js: 18.x or higher
- npm: 9.x or higher
- OS: Windows, macOS, or Linux
