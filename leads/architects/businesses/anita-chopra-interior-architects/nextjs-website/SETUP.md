# Setup Instructions

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Copy Images from Old Website

Copy the following images from the old website to `public/images/`:

**From**: `../website/assets/images/`
**To**: `public/images/`

Required images:
- `project-1.png`
- `project-2.png`
- `project-3.png`
- `project-4.png` (if exists, otherwise duplicate project-1.png)
- `about-hero.png` (if exists, otherwise use project-1.png)

### Windows Command (run from nextjs-website directory):
```cmd
mkdir public\images 2>nul
copy ..\website\assets\images\project-1.png public\images\
copy ..\website\assets\images\project-2.png public\images\
copy ..\website\assets\images\project-3.png public\images\
copy ..\website\assets\images\project-1.png public\images\project-4.png
copy ..\website\assets\images\project-1.png public\images\about-hero.png
```

### 3. Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000

### 4. Build for Production
```bash
npm run build
```

The static site will be generated in the `out/` directory.

## Project Structure

```
nextjs-website/
├── app/                  # Pages and layouts
├── components/           # React components
├── lib/                  # Utilities
├── public/images/        # Static images (copy here)
└── package.json
```

## What's Included

### Pages
- **Home** (`/`) - Hero with Vortex effect, services, portfolio preview, stats
- **About** (`/about`) - Company story, credentials, philosophy
- **Services** (`/services`) - Detailed service offerings
- **Portfolio** (`/portfolio`) - Project gallery
- **Contact** (`/contact`) - Contact form and information

### Design Components
- **Vortex**: Particle animation (hero section)
- **Animated Grid Pattern**: Background animation
- **Background Paths**: SVG path animations

### Color Scheme
- Primary: Rose (#E84A70)
- Secondary: Light Pink
- Accent: Pink
- Clean, professional aesthetic

### Typography
- **Display**: Playfair Display (headings)
- **Body**: Epilogue (content)

## Customization

### Colors
Edit `app/globals.css` to change the color scheme:
```css
:root {
  --primary: 346 77% 55%;  /* Rose */
  --secondary: 338 72% 85%; /* Light Pink */
  --accent: 330 81% 60%;    /* Pink */
}
```

### Content
Update business information in:
- `components/footer.tsx` - Contact details
- `app/page.tsx` - Homepage content
- Other page files in `app/` directory

## Troubleshooting

### Images not showing?
- Ensure images are in `public/images/` directory
- Check file names match exactly (case-sensitive)
- Restart dev server after adding images

### Build errors?
- Run `npm install` again
- Delete `.next` folder and rebuild
- Check Node.js version (18+ required)

## Support

For questions or issues, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
