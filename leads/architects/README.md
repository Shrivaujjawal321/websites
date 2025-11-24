# 🏛️ ArchHost - Premium Architecture Directory

**A curated directory of 200 premium architecture firms in Delhi NCR**

ArchHost is a central repository website that showcases architect portfolios with beautiful, responsive designs enhanced with DaisyUI components.

---

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Development](#development)
- [Architecture](#architecture)
- [Contributing](#contributing)

---

## ✨ Features

- **200 Architect Portfolios**: Curated collection of Delhi's finest architectural firms
- **Premium Design**: Enhanced with DaisyUI and Tailwind CSS for modern aesthetics
- **Smart Search**: Real-time search across names, locations, specializations
- **Advanced Filtering**: Filter by status, specialization, alphabetical order
- **Responsive Design**: Mobile-first approach with drawer navigation
- **Grid/List Views**: Toggle between card grid and list layouts
- **Dynamic Statistics**: Live counters showing total architects and premium sites
- **Fast Performance**: Static site generation for lightning-fast load times

---

## 📁 Project Structure

```
architects/
├── index.html                 # Main ArchHost landing page
├── assets/
│   ├── css/
│   │   └── archhost.css      # Custom styles and animations
│   └── js/
│       └── archhost.js       # Search, filter, and navigation logic
├── businesses/                # All architect websites
│   ├── saket-design-consultancy/
│   │   └── website/
│   │       ├── index.html
│   │       ├── about.html
│   │       ├── services.html
│   │       ├── portfolio.html
│   │       ├── contact.html
│   │       ├── assets/
│   │       ├── css/
│   │       └── js/
│   ├── priya-kapoor-design-consultancy/
│   └── ... (200 total)
├── data/
│   ├── architects.json       # Metadata for all businesses
│   └── slug-mapping.json     # URL slug mappings
├── scripts/
│   ├── prepare-archhost.js   # Generate metadata
│   └── restructure-businesses.js  # Directory restructuring
├── Resources/
│   └── architects_200_list.json  # Source data
├── .gitignore
├── package.json
├── vercel.json               # Vercel deployment config
├── railway.json              # Railway deployment config
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 14+ installed
- Git installed

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/archhost.git
   cd archhost/leads/architects
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start local server**
   ```bash
   npm start
   # or
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd leads/architects
   vercel
   ```

3. **Production deployment**
   ```bash
   vercel --prod
   ```

### Deploy to Railway

1. **Install Railway CLI**
   ```bash
   npm i -g @railway/cli
   ```

2. **Login and deploy**
   ```bash
   railway login
   railway init
   railway up
   ```

### Deploy to GitHub Pages

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages
   - Select branch: `main`
   - Select folder: `/leads/architects`
   - Save

3. **Access at**
   ```
   https://yourusername.github.io/archhost
   ```

---

## 🛠️ Development

### Adding New Architects

1. **Add to source data**
   - Edit `Resources/architects_200_list.json`
   - Add new architect object with required fields

2. **Regenerate metadata**
   ```bash
   npm run prepare
   ```

3. **Build architect website**
   ```bash
   node ../../../agents/website-builder.js
   ```

4. **Enhance with UI**
   ```bash
   node ../../../agents/ui-enhancer.js --scan
   ```

### Modifying ArchHost Design

**Edit HTML**: `index.html`
- Change layout, structure, or content

**Edit Styles**: `assets/css/archhost.css`
- Modify colors, animations, or responsive breakpoints

**Edit Logic**: `assets/js/archhost.js`
- Update search algorithm, filters, or card rendering

### Scripts

```bash
# Generate metadata from source
npm run prepare

# Start development server
npm run dev

# Build (for static sites, this is a no-op)
npm run build
```

---

## 🏗️ Architecture

### Data Flow

1. **Source Data** (`Resources/architects_200_list.json`)
   - Raw data with 200 architects
   - Professional details, specializations, portfolio info

2. **Metadata Generation** (`data/architects.json`)
   - URL slugs created
   - Build status tracked
   - Thumbnail paths mapped

3. **Website Rendering**
   - JavaScript fetches `architects.json`
   - Cards dynamically generated
   - Search/filter applied in real-time

### Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **CSS Framework**: Tailwind CSS + DaisyUI
- **Icons**: Font Awesome 6
- **Hosting**: Static (Vercel/Railway/GitHub Pages)
- **Build**: Node.js scripts for automation

### Website Structure

Each architect website includes:
- `index.html` - Homepage with hero and featured projects
- `about.html` - About the firm and founder
- `services.html` - Services offered
- `portfolio.html` - Project showcase
- `contact.html` - Contact form and details
- `assets/` - Images, CSS, JavaScript

### Build Status

- **Enhanced**: DaisyUI-enhanced premium design
- **Built**: Basic HTML/CSS website
- **Pending**: Not yet generated

---

## 🎨 Customization

### Change Theme

Edit `index.html` line 3:
```html
<html lang="en" data-theme="luxury">
```

Available themes: `luxury`, `dark`, `emerald`, `synthwave`, `night`, `garden`

### Modify Color Scheme

Edit `assets/css/archhost.css`:
```css
:root {
  --primary: #your-color;
  --secondary: #your-color;
}
```

### Add New Filters

Edit `assets/js/archhost.js` in the `filterBy()` function:
```javascript
function filterBy(category) {
  // Add your custom filter logic
}
```

---

## 📊 Statistics

- **Total Architects**: 200
- **Websites Built**: 200 (100%)
- **Enhanced Sites**: 134 (67%)
- **Locations Covered**: 50+ areas in Delhi NCR
- **Specializations**: 20+ architecture categories

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- **DaisyUI** for beautiful UI components
- **Tailwind CSS** for utility-first styling
- **Font Awesome** for comprehensive icons
- **Gemini API** for AI-generated images

---

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Email: support@archhost.com

---

## 🔮 Roadmap

- [ ] Video integration (Veo API)
- [ ] Advanced analytics dashboard
- [ ] User reviews and ratings
- [ ] Project cost estimator
- [ ] AR/VR project previews
- [ ] Multi-language support
- [ ] SEO optimization
- [ ] Blog section

---

**Built with ❤️ by Web Building Agency**

Visit live: [https://archhost.vercel.app](https://archhost.vercel.app)
