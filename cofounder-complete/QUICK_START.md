# 🚀 Quick Start Guide - 5 Minutes

## Step 1: Install & Setup (2 min)

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

## Step 2: Get Supabase Keys (2 min)

1. Go to [supabase.com](https://supabase.com)
2. Create new project (takes ~1 min)
3. Copy URL and Anon Key from Settings → API
4. Paste into `.env` file

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxx...
```

## Step 3: Create Database (1 min)

Copy the SQL from `README.md` → "Setup Database Tables" section and paste into Supabase SQL Editor.

## Step 4: Start Development

```bash
npm run dev
```

Visit `http://localhost:3000` ✅

---

## 📝 Test the Platform

**Account 1:**
```
Email: founder1@example.com
Password: Test123!
```

**Account 2:**
```
Email: founder2@example.com
Password: Test123!
```

## 🎯 Quick Test Flow

1. Sign up with first account
2. Complete profile with photo
3. Choose subscription plan
4. Browse other profiles (matching scores shown)
5. Send match request
6. Log out and test with second account
7. Accept match request
8. Try messaging (payment wall for free users)

---

## 🎨 Customize in 60 Seconds

**Change Colors:**
Open `tailwind.config.js` and update:
```javascript
colors: {
  primary: '#your-color',
  accent: '#your-color',
}
```

**Change App Name:**
Search and replace "CoFounder" with your name

**Change Video Background:**
Find video URL in page components and replace with yours

---

## 💡 Common Issues

| Issue | Fix |
|-------|-----|
| Supabase not connecting | Check `.env` file has correct URLs |
| Login not working | Verify tables created in Supabase |
| Images not uploading | Create `profile-images` bucket in Storage |
| Blank page | Open browser console (F12) for errors |

---

## 📦 Build for Production

```bash
npm run build
vercel --prod  # or netlify deploy --prod --dir=dist
```

---

## ✨ Features Overview

- ✅ User authentication with profile photos
- ✅ AI-powered matching with scoring (50-100% compatibility)
- ✅ Real-time messaging between matched founders
- ✅ Payment wall for free users ($1 to unlock messaging)
- ✅ Subscription system (Free/Pro/Premium plans)
- ✅ Beautiful glass morphism UI with animations
- ✅ Mobile-responsive design
- ✅ Video backgrounds on all pages
- ✅ Fast performance with Vite

---

**Questions?** Check `README.md` for detailed documentation!

Happy building! 🎉
