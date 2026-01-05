# Quick Setup Guide

## Installation Steps

1. **Navigate to the project directory:**
```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects\businesses\premium-interior-architects\website"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

4. **Open in browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
```

This will generate a static export in the `/out` directory ready for deployment.

## Project Structure

- `/app` - Next.js 14 App Router pages
- `/components` - Reusable React components
- `/components/ui` - Advanced UI components (Canvas Reveal, Vortex, Animated Tooltip)
- `/lib` - Utility functions
- `/public` - Static assets

## Key Features

### Pages
- **Home** (`/`) - Vortex hero, Canvas Reveal services, stats, team
- **About** (`/about`) - Company story, values, credentials
- **Services** (`/services`) - Detailed offerings, process, features
- **Portfolio** (`/portfolio`) - Project showcase with filtering
- **Contact** (`/contact`) - Contact form and information

### Design System
- **Colors**: Bistre theme (#3D2B1F, #231912, #6B5344, #8B6F47)
- **Fonts**: Sorts Mill Goudy (headings), IBM Plex Sans (body)
- **Components**: Canvas Reveal Effect, Vortex, Animated Tooltip

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js
- Simplex Noise

## Dependencies Overview

All required dependencies are listed in `package.json`:
- React & Next.js for framework
- Framer Motion for animations
- Three.js for 3D effects
- Simplex Noise for particle effects
- Lucide React for icons
- Tailwind CSS for styling

## Troubleshooting

**Issue**: Module not found errors
**Solution**: Run `npm install` again

**Issue**: Port 3000 already in use
**Solution**: Kill the process or use a different port: `npm run dev -- -p 3001`

**Issue**: Build errors
**Solution**: Check `next.config.js` has `output: 'export'` configured

## Next Steps After Setup

1. Replace Unsplash placeholder images with actual project photos
2. Add real team member photos
3. Configure contact form backend
4. Add Google Maps integration
5. Set up deployment (Vercel, Netlify, etc.)
6. Add analytics tracking
7. Customize content as needed

## Deployment

### Static Export
The project is configured for static export. After running `npm run build`, deploy the `/out` directory to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

### Recommended Hosting
- **Vercel**: Optimal for Next.js (native support)
- **Netlify**: Easy drag-and-drop deployment
- **AWS S3 + CloudFront**: Scalable CDN solution

## Support

For questions or issues, refer to:
- README.md - Project documentation
- IMPLEMENTATION_REPORT.md - Detailed implementation details
- Next.js documentation: https://nextjs.org/docs
