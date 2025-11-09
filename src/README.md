# Daily Doodle Tracker 🎨

A collaborative doodle tracking app for classrooms, built with React, TypeScript, Tailwind CSS, and Supabase.

## 🚀 Quick Deploy to Vercel

### Easy Method: Export from Figma Make (Recommended)

1. **In Figma Make**: Click the "Export" button to download the updated code
2. **Unzip** the folder
3. **Go to [vercel.com](https://vercel.com)** and sign up (free)
4. **Click "Add New Project"** → Upload your unzipped folder
5. **Vercel will auto-detect settings** → Click "Deploy"
6. **Add Environment Variables** in Vercel Dashboard:
   - Go to Settings → Environment Variables
   - Add: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
7. **Redeploy** after adding variables

### Alternative: Manual Deploy

If you have the code locally:

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build

# Deploy to Vercel
npx vercel
```

## 📁 Project Structure

```
daily-doodle-tracker/
├── src/
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   ├── components/          # React components
│   ├── utils/               # API utilities
│   └── styles/              # CSS styles
├── supabase/
│   └── functions/server/    # Backend API
├── index.html               # HTML entry
├── package.json             # Dependencies
├── vite.config.ts           # Vite config
└── vercel.json              # Vercel config
```

## 🎓 Using the App

### For Students (Viewers)
- No login needed - just visit the URL
- Browse all doodles from the class
- Navigate between months

### For Teachers/Editors
1. Click "Editor Login"
2. Sign up to create an editor account
3. Add doodles by clicking "Add Doodle" on any day
4. Remove doodles by hovering and clicking the X button

## 🔧 Features

- ✅ Multi-user persistent storage with Supabase
- ✅ Permission controls (viewers vs editors)
- ✅ Month navigation (Nov 2025 - May 2026)
- ✅ Multiple doodles per day
- ✅ Optional titles for doodles
- ✅ Responsive horizontal scrolling layout
- ✅ Real-time stats tracking

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **Backend**: Supabase (Database + Storage + Auth)
- **Hosting**: Vercel
- **Build Tool**: Vite

## 📝 License

For educational use.
