# 🔧 Troubleshooting Guide

## Issue 1: "404: NOT_FOUND" when visiting the site

### ✅ Solution:
This was caused by duplicate App.tsx files and incorrect Vite config. I've fixed it!

**What to do:**
1. Commit and push the changes to GitHub
2. Vercel will auto-redeploy
3. Wait 2-3 minutes
4. Click "Visit" - should work now

---

## Issue 2: Build succeeds but site is blank/white

### Possible Causes:
1. JavaScript errors in the browser console
2. Missing environment variables

### ✅ Solution:
1. Open the site
2. Press F12 (or right-click → Inspect)
3. Click "Console" tab
4. Look for red errors
5. Share the error message with me

---

## Issue 3: "Failed to add doodle" or doodles don't save

### ✅ Solution:
This means your environment variables aren't set correctly.

**Fix:**
1. Go to Vercel → Settings → Environment Variables
2. Make sure you have ALL THREE:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Click "Redeploy" after adding them

---

## Issue 4: Build fails with "Cannot find module"

### ✅ Solution:
1. Check the build logs in Vercel
2. Look for which module is missing
3. Likely cause: package.json is missing a dependency

**Fix:**
- Make sure you're using the latest export from Figma Make
- The package.json should list all dependencies

---

## Issue 5: Images don't load

### Possible Causes:
1. Supabase Storage bucket not created
2. Environment variables missing

### ✅ Solution:
1. Check browser console for errors (F12)
2. If you see "403 Forbidden" or "401 Unauthorized":
   - Verify all 3 env vars are set in Vercel
   - Make sure SUPABASE_SERVICE_ROLE_KEY is correct
3. Redeploy after fixing

---

## Issue 6: Can't log in / "Sign up failed"

### ✅ Solution:
1. Check browser console for errors
2. Verify environment variables are set
3. Try these steps:
   - Clear browser cache
   - Try in incognito/private mode
   - Check Vercel logs for server errors

---

## How to Check Vercel Logs:

1. Go to vercel.com → Your Project
2. Click on a deployment (the one with "Ready" status)
3. Click "Logs" or "Functions" tab
4. Look for errors in red
5. Share relevant errors with me

---

## How to Force Redeploy:

Sometimes Vercel's cache needs to be cleared:

1. Go to Deployments tab
2. Click "⋯" on the latest deployment
3. Click "Redeploy"
4. Check "Use existing Build Cache" → UNCHECK it
5. Click "Redeploy" again

---

## Common Error Messages:

### "Cannot read property of undefined"
- Usually means environment variables aren't loaded
- Solution: Add env vars and redeploy

### "Network Error" or "Failed to fetch"
- Your backend (Supabase) isn't reachable
- Solution: Check env vars, especially SUPABASE_URL

### "CORS error"
- Should not happen with Supabase
- If you see this, let me know

---

## Still Stuck?

Share with me:
1. The exact error message
2. Screenshot of the Vercel deployment page
3. Screenshot of browser console (F12 → Console tab)
4. Which step you're on

I'll help you fix it! 🚀
