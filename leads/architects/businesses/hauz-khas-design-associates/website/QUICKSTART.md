# Quick Start Guide

## Hauz Khas Design Associates Website

This is a production-ready Next.js 14 website. Follow these steps to get started:

---

## Step 1: Install Dependencies

Open your terminal in the `website` directory and run:

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- and more...

---

## Step 2: Run Development Server

Start the development server:

```bash
npm run dev
```

The website will be available at: **http://localhost:3000**

---

## Step 3: View the Website

Open your browser and navigate to http://localhost:3000

You should see:
- **Home Page**: Animated hero with background boxes
- **About Page**: Company history and credentials
- **Services Page**: Interactive icon cloud with services
- **Portfolio Page**: Projects with animated grid pattern
- **Contact Page**: Contact form and information

---

## Step 4: Build for Production

When ready to deploy, create a production build:

```bash
npm run build
```

This generates a static export in the `out/` directory.

---

## Step 5: Deploy

Upload the contents of the `out/` directory to any static hosting service:

- **Vercel**: Connect your repo and deploy automatically
- **Netlify**: Drag and drop the `out` folder
- **GitHub Pages**: Push to gh-pages branch
- **AWS S3**: Upload to S3 bucket
- **Any web server**: Upload via FTP/SFTP

---

## Customization Guide

### Update Business Information

#### Contact Details
Edit: `app/contact/page.tsx`
- Update phone numbers
- Update email addresses
- Update business hours
- Update address

#### Footer
Edit: `components/footer.tsx`
- Update contact information
- Update services list
- Update links

### Add Real Images

Replace Unsplash placeholder images with your actual project photos:

#### Portfolio Projects
Edit: `app/portfolio/page.tsx`
- Update the `projects` array
- Replace `image` URLs with your photos
- Update project descriptions

#### Homepage
Edit: `app/page.tsx`
- Add real testimonials
- Update statistics

### Customize Colors

Edit: `tailwind.config.ts`
Current theme colors:
- Primary: #708090 (Slate)
- Gunmetal: #2a3439
- Secondary: #f5f7f9 (Light)

### Customize Typography

Edit: `app/globals.css`
Current fonts:
- Headings: Zilla Slab
- Body: Source Sans Pro

To change fonts, update the Google Fonts import URL at the top of the file.

---

## Project Structure

```
website/
├── app/                    # Pages (App Router)
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # UI components
│   ├── footer.tsx        # Site footer
│   └── navbar.tsx        # Site navigation
├── lib/                   # Utilities
├── public/               # Static files
└── Configuration files
```

---

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server (not needed for static export)
- `npm run lint` - Run ESLint

---

## Features Included

1. **Background Boxes**: Animated grid (Homepage hero)
2. **Interactive Icon Cloud**: 3D rotating icons (Services page)
3. **Animated Grid Pattern**: Dynamic pattern (Portfolio page)
4. **Responsive Design**: Works on all devices
5. **SEO Optimized**: Meta tags included
6. **Contact Form**: With validation and success messages
7. **Mobile Menu**: Hamburger menu for mobile devices

---

## Troubleshooting

### Dependencies won't install
- Make sure you have Node.js 18+ installed
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Build errors
- Check that all TypeScript files have no errors
- Run `npm run lint` to check for issues

### Images not loading
- Make sure image URLs are valid
- For local images, place them in `public/` folder
- Reference local images as `/image-name.jpg`

---

## Support

For questions or issues:
- Review the README.md file
- Review the PROJECT_SUMMARY.md file
- Check Next.js documentation: https://nextjs.org/docs

---

## Next Steps

1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Customize content with your real data
4. Add your project images
5. Test on mobile devices
6. Build for production: `npm run build`
7. Deploy to your hosting service

**Enjoy your new website!**
