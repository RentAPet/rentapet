# $rentapet Website Setup Guide

Your 4-page memecoin website is ready! Here's how to customize and deploy it.

## Quick Customization Checklist

### 1. Replace Placeholder Links

Search and replace these throughout the site:

- `[YOUR-TOKEN-LINK]` → Your pump.fun token page URL
- `[YOUR-TOKEN-ADDRESS]` → Your token contract address (for Dexscreener)
- `[YOUR-HANDLE]` → Your X/Twitter handle
- `[YOUR-GROUP]` → Your Telegram group username/link

### 2. Add Your Meme Image

1. Generate your meme image (see `MEME_IMAGE_PROMPTS.md`)
2. Save it as `public/meme-image.png` (1024x1024px)
3. Update `app/page.tsx` line ~20 to use your image:

```tsx
<Image
  src="/meme-image.png"
  alt="$rentapet - RentAPet"
  width={1024}
  height={1024}
  className="rounded-2xl shadow-2xl"
/>
```

### 3. Update Dexscreener Chart

In `app/page.tsx`, replace the iframe src with your token address:
```tsx
src="https://dexscreener.com/solana/YOUR-TOKEN-ADDRESS?embed=1&theme=dark&trades=0&info=0"
```

### 4. Customize Colors (Optional)

Edit `app/globals.css` to change the primary color theme if needed.

## Deployment Options

### Option 1: Vercel (Recommended - Free)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy (auto-detects Next.js)
5. Add custom domain (optional)

**Time:** 5 minutes  
**Cost:** Free

### Option 2: Netlify (Free)

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import repository
4. Build command: `npm run build`
5. Publish directory: `.next`

**Time:** 5 minutes  
**Cost:** Free

### Option 3: Railway (Free tier available)

1. Push to GitHub
2. Go to [railway.app](https://railway.app)
3. New project → Deploy from GitHub
4. Auto-detects Next.js

**Time:** 5 minutes  
**Cost:** Free tier available

## Domain Setup (Optional but Recommended)

### Get a Domain
- **Namecheap:** ~$10/year for `.xyz` or `.ai` domains
- **Cloudflare:** ~$8/year, includes privacy
- **Google Domains:** ~$12/year

### Suggested Domains
- `petrent.ai`
- `airentpets.xyz`
- `petrent.xyz`
- `aipetrent.com`

### Connect Domain to Vercel
1. In Vercel dashboard → Your project → Settings → Domains
2. Add your domain
3. Update DNS records as instructed
4. Wait for SSL (automatic, ~5 mins)

## Post-Launch Checklist

- [ ] Replace all placeholder links
- [ ] Add your meme image
- [ ] Update Dexscreener chart embed
- [ ] Test all links work
- [ ] Add domain (optional)
- [ ] Update pump.fun description with website link
- [ ] Share website link on X/Telegram

## SEO Optimization (Optional)

Add to `app/layout.tsx` metadata:
- Keywords
- Author
- More detailed descriptions

## Analytics (Optional)

Add Google Analytics or Plausible:
1. Get tracking code
2. Add to `app/layout.tsx` or create `components/Analytics.tsx`

## Performance Tips

- Images are already optimized with Next.js Image component
- Static pages are pre-rendered
- Minimal JavaScript = fast load times

## Customization Ideas

- Add a countdown timer (if presale)
- Add holder count (if API available)
- Add live price ticker
- Add meme gallery
- Add roadmap page (see templates)

## Support

If you need help:
- Check Next.js docs: nextjs.org/docs
- Vercel docs: vercel.com/docs
- Ask in your Telegram group

---

**Ready to launch?** Deploy, customize, and share! 🚀🐶🤖
