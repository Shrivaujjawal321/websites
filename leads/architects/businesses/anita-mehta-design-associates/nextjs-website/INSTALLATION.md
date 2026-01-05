# Installation Instructions

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Setup Steps

### 1. Navigate to the project directory
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\anita-mehta-design-associates\nextjs-website"
```

### 2. Install dependencies
```bash
npm install
```

### 3. Copy images from original website
You need to copy these images from the original website directory to `public/images/`:

Source: `E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\anita-mehta-design-associates\website\assets\images\`

Copy these files:
- `project-1.png` → `public/images/project-1.png`
- `project-2.png` → `public/images/project-2.png`
- `project-3.png` → `public/images/project-3.png`
- `project-4.png` → `public/images/project-4.png`
- `about-hero.png` → `public/images/about-hero.png`

PowerShell command:
```powershell
Copy-Item "..\website\assets\images\project-1.png" "public\images\"
Copy-Item "..\website\assets\images\project-2.png" "public\images\"
Copy-Item "..\website\assets\images\project-3.png" "public\images\"
Copy-Item "..\website\assets\images\project-4.png" "public\images\"
```

### 4. Run development server
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Build for production
```bash
npm run build
```

This will create a static export in the `out/` directory that can be deployed to any static hosting service.

## Troubleshooting

### Images not showing
- Make sure images are in `public/images/` directory
- Images are referenced as `/images/project-1.png` in the code
- Check image file names match exactly (case-sensitive)

### Build errors
- Run `npm install` again to ensure all dependencies are installed
- Delete `.next` folder and `node_modules`, then reinstall: `rm -rf .next node_modules && npm install`

## Deployment

The built site can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- GitHub Pages
- Any static hosting service

Simply upload the contents of the `out/` directory after running `npm run build`.
