# 🚀 Complete Vercel Deployment Guide

## Problem: You're seeing "404: NOT_FOUND" on Vercel

This means Vercel doesn't have the configuration files it needs to build your React app.

---

## ✅ SOLUTION (Choose One):

### 🎯 Method 1: Re-Export & Deploy (EASIEST - 5 minutes)

1. **In Figma Make** (you're here now):
   - Click **"Export"** button (top right corner)
   - Download the ZIP file to your computer
   - Unzip it

2. **Delete old Vercel project**:
   - Go to vercel.com → Your Projects
   - Click on "dailydoodle" project
   - Settings → scroll to bottom → "Delete Project"
   - Type the project name to confirm

3. **Deploy fresh**:
   - Go to [vercel.com](https://vercel.com)
   - Click **"Add New Project"** or **"Import Project"**
   - Choose "Upload folder" or drag-and-drop your unzipped folder
   - Vercel will auto-detect it's a Vite project
   - Click **"Deploy"** (don't change any settings yet)

4. **Wait for build** (2-3 minutes):
   - If it succeeds, continue to step 5
   - If it fails, check the error logs

5. **Add Environment Variables** (CRITICAL):
   - In your Vercel project dashboard
   - Go to **Settings** → **Environment Variables**
   - Add these THREE variables:

   ```
   Name: SUPABASE_URL
   Value: https://oagcxjqatlqomlcxehar.supabase.co
   
   Name: SUPABASE_ANON_KEY
   Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9hZ2N4anFhdGxxb21sY3hlaGFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1NDYwNDYsImV4cCI6MjA3ODEyMjA0Nn0.AbqI1dPbl2auPbZYRyMdisg0Ats-MsICxSn7099C7yQ
   
   Name: SUPABASE_SERVICE_ROLE_KEY
   Value: [GET THIS FROM SUPABASE - see instructions below]
   ```

6. **Get SUPABASE_SERVICE_ROLE_KEY**:
   - Go to [supabase.com](https://supabase.com)
   - Login → Find your project
   - Go to **Settings** → **API**
   - Copy the `service_role` key (NOT the `anon` key)
   - Paste it as the value for SUPABASE_SERVICE_ROLE_KEY

7. **Redeploy**:
   - Go to **Deployments** tab
   - Click the **"⋯"** menu on the latest deployment
   - Click **"Redeploy"**
   - Wait 2-3 minutes

8. **Test your app**:
   - Click "Visit" to open your live app
   - Try logging in and adding a doodle
   - Share the URL with your class!

---

### 🛠️ Method 2: Fix Current Deployment

If you're comfortable with code and already have Git set up:

1. **Download the export from Figma Make**
2. **Replace your local files** with the new export
3. **Commit and push** to your Git repository
4. **Vercel will auto-redeploy**
5. **Add environment variables** (see step 5-6 above)
6. **Redeploy** (see step 7 above)

---

## 📋 Checklist: Is Everything Set Up?

- [ ] Exported latest code from Figma Make
- [ ] Deployed to Vercel successfully
- [ ] Added all 3 environment variables
- [ ] Redeployed after adding variables
- [ ] Visited the live URL and it loads (no 404 error)
- [ ] Created an editor account (signup)
- [ ] Successfully added a test doodle
- [ ] Test doodle appears and persists after refresh

---

## 🐛 Troubleshooting

### "404: NOT_FOUND" Error
- **Solution**: Re-export from Figma Make and deploy fresh (Method 1 above)

### "500: Internal Server Error" or doodles won't save
- **Solution**: Check that all 3 environment variables are added in Vercel
- Make sure you redeployed AFTER adding them

### "Failed to add doodle" error
- **Solution**: Double-check your SUPABASE_SERVICE_ROLE_KEY is correct
- Go to Vercel → Settings → Environment Variables → Edit the key

### Build fails with "module not found"
- **Solution**: Make sure you exported the latest version from Figma Make
- The new export includes package.json with all dependencies

### Can't find Supabase Service Role Key
1. Go to supabase.com and login
2. Click on your project (oagcxjqatlqomlcxehar)
3. Left sidebar → Settings (gear icon)
4. Click "API" in settings menu
5. Scroll to "Project API keys"
6. Copy the `service_role` key (it's long, starts with "eyJ...")

---

## 🎓 After Deployment

### For Your Class (Students):
Just share the Vercel URL! No login needed to view doodles.

### For Editors (You/Teachers):
1. Visit your URL
2. Click "Editor Login"
3. Click "Sign up" and create an account
4. Only share editor credentials with trusted people

---

## ❓ Still Having Issues?

Take a screenshot of the error and let me know what step you're on!
