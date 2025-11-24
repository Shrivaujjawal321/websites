# 🚀 ArchHost Quick Start

## 30-Second Local Preview

```bash
cd "E:\agentic_dev_env\All_Projects\Lab\Web Building Agency\leads\architects"
npm start
```

Open: http://localhost:3000

---

## 2-Minute Vercel Deployment

```bash
npm i -g vercel
vercel login
vercel --prod
```

Done! Your site is live.

---

## File Structure at a Glance

```
architects/
├── index.html          # Your main ArchHost page
├── businesses/         # 200 architect websites
├── data/
│   └── architects.json # All architect metadata
└── assets/             # CSS, JS, Images
```

---

## Key Features

✅ **Search**: Real-time search across 200 architects
✅ **Filter**: By status, location, specialization
✅ **Responsive**: Mobile, tablet, desktop
✅ **Fast**: Static site, instant loading
✅ **Premium**: DaisyUI-enhanced design

---

## Common Commands

```bash
# Start local server
npm start

# Update metadata
npm run prepare

# Deploy to Vercel
vercel --prod

# Deploy to Railway
railway up
```

---

## URLs After Deployment

- **ArchHost**: `https://archhost.vercel.app`
- **Example Architect**: `https://archhost.vercel.app/businesses/saket-design-consultancy/website/`

---

## Troubleshooting

**Q: 404 errors?**
A: Ensure `businesses/` folder is committed to Git

**Q: JSON not loading?**
A: Check that `data/architects.json` exists

**Q: Slow loading?**
A: Enable CDN on your hosting platform

---

## Next Steps

1. ✅ Test locally
2. ✅ Deploy to hosting
3. ✅ Configure custom domain (optional)
4. ✅ Share with clients

---

**Need Help?** Check README.md or DEPLOYMENT.md
