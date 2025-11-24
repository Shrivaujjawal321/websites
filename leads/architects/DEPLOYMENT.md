# 🚀 ArchHost Deployment Guide

This guide walks you through deploying ArchHost to various hosting platforms.

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All 200 websites are built (check `data/architects.json`)
- [ ] Metadata is up to date (`npm run prepare`)
- [ ] Local testing completed (`npm start`)
- [ ] Git repository initialized
- [ ] `.gitignore` in place

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended for Static Sites)

**Pros**: Fastest deployment, automatic HTTPS, great performance
**Best for**: Static sites, instant deployments

#### Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to project
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects"

# Login
vercel login

# Deploy (first time)
vercel

# Production deploy
vercel --prod
```

#### Deploy via GitHub

1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial ArchHost deployment"
   git remote add origin https://github.com/yourusername/archhost.git
   git push -u origin main
   ```

2. Connect to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     - Framework Preset: Other
     - Root Directory: `./`
     - Build Command: (leave empty)
     - Output Directory: `./`
   - Click "Deploy"

3. Your site will be live at: `https://archhost.vercel.app`

---

### Option 2: Railway

**Pros**: Easy Docker support, database integration, cron jobs
**Best for**: Full-stack apps, scheduled tasks

#### Deploy via CLI

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Link to project (or create new)
railway link

# Deploy
railway up

# Open in browser
railway open
```

#### Deploy via GitHub

1. Push to GitHub (same as Vercel steps above)

2. Connect to Railway:
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway will auto-detect settings from `railway.json`
   - Click "Deploy"

3. Add custom domain (optional):
   - Go to project settings
   - Add domain: `archhost.yourdomain.com`
   - Update DNS records

---

### Option 3: GitHub Pages

**Pros**: Free, integrated with GitHub, simple setup
**Best for**: Public repositories, documentation sites

#### Steps

1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "ArchHost deployment"
   git remote add origin https://github.com/yourusername/archhost.git
   git push -u origin main
   ```

2. Enable GitHub Pages:
   - Go to repository → Settings
   - Navigate to "Pages" section
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
   - Save

3. Access at:
   ```
   https://yourusername.github.io/archhost/
   ```

#### Custom Domain (Optional)

1. Add `CNAME` file in root:
   ```bash
   echo "archhost.yourdomain.com" > CNAME
   git add CNAME
   git commit -m "Add custom domain"
   git push
   ```

2. Update DNS:
   ```
   CNAME record: archhost → yourusername.github.io
   ```

---

### Option 4: Netlify

**Pros**: Continuous deployment, form handling, split testing
**Best for**: JAMstack sites, A/B testing

#### Deploy via Drag & Drop

1. Build site locally (optional for static sites)
2. Go to [netlify.com](https://netlify.com)
3. Drag the `architects/` folder to Netlify
4. Site deployed instantly!

#### Deploy via CLI

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

---

## 🔧 Environment Configuration

### Update API Endpoints

If you add backend functionality, update in `assets/js/archhost.js`:

```javascript
const API_BASE = process.env.NODE_ENV === 'production'
  ? 'https://api.archhost.com'
  : 'http://localhost:3000';
```

### Environment Variables

For Vercel/Railway, add via dashboard:
- `NODE_ENV=production`
- `API_KEY=your-api-key` (if needed)

---

## 📊 Post-Deployment

### Verify Deployment

1. **Check Homepage**: `https://your-domain.com`
2. **Test Search**: Try searching for architects
3. **Test Links**: Click on architect cards
4. **Mobile Test**: Check responsive design
5. **Performance**: Run Lighthouse audit

### Monitor Performance

```bash
# Vercel Analytics
vercel --analytics

# Railway Logs
railway logs
```

---

## 🔄 Continuous Deployment

### Auto-deploy on Git Push

**Vercel/Railway/Netlify** automatically redeploy when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update architect data"
git push

# Deployment triggers automatically
```

---

## 🌐 Custom Domain Setup

### Vercel

1. Go to Project Settings → Domains
2. Add domain: `archhost.com`
3. Update DNS:
   ```
   A record: @ → 76.76.21.21
   CNAME: www → cname.vercel-dns.com
   ```

### Railway

1. Go to Project Settings → Domains
2. Add custom domain
3. Update DNS:
   ```
   CNAME: archhost → your-project.up.railway.app
   ```

---

## 🔐 SSL/HTTPS

All modern hosting platforms provide automatic HTTPS:

- ✅ Vercel: Auto SSL (Let's Encrypt)
- ✅ Railway: Auto SSL
- ✅ Netlify: Auto SSL
- ✅ GitHub Pages: Auto SSL

---

## 📈 Scaling Considerations

### CDN Integration

- Vercel/Netlify: Built-in global CDN
- Railway: Add Cloudflare for CDN
- GitHub Pages: Uses GitHub's CDN

### Performance Optimization

```bash
# Minify assets (optional)
npm i -g html-minifier terser

# Minify HTML
html-minifier --input-dir . --output-dir dist --collapse-whitespace

# Minify JS
terser assets/js/archhost.js -o assets/js/archhost.min.js
```

---

## 🐛 Troubleshooting

### Issue: 404 on Business Pages

**Solution**: Ensure `businesses/` folder is committed to Git

```bash
git add businesses/ -f
git commit -m "Add businesses folder"
git push
```

### Issue: JSON Not Loading

**Solution**: Check CORS headers and file paths

```javascript
// In archhost.js, use absolute path
fetch('/data/architects.json')
```

### Issue: Slow Loading

**Solutions**:
- Enable CDN
- Compress images
- Lazy load thumbnails

---

## 📝 Deployment Checklist

- [ ] Code tested locally
- [ ] Git repository created
- [ ] `.gitignore` configured
- [ ] README.md updated
- [ ] Hosting platform selected
- [ ] Environment variables set
- [ ] Custom domain configured (optional)
- [ ] SSL certificate enabled
- [ ] Performance tested
- [ ] Mobile responsiveness checked
- [ ] Analytics configured (optional)

---

## 🎉 Success!

Your ArchHost is now live! Share the URL:

```
🔗 https://archhost.vercel.app
🔗 https://archhost.railway.app
🔗 https://archhost.yourdomain.com
```

---

**Questions?** Open an issue or contact support.
