# 🚀 GitHub Setup Guide

## Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in:
   - **Repository name**: `ken-beauty-campaign` (or any name you like)
   - **Description**: "Ken Beauty Model of the Month Campaign 2026"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **"Create repository"**

## Step 2: Connect Your Local Project to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Make sure you're in the project directory
cd "c:\Users\garen\Desktop\01-WEB-DEV\KEN-2026-CAMPAIGN"

# Add all files (already done if you ran git add)
git add .

# Create first commit
git commit -m "Initial commit: Ken Beauty Campaign website"

# Add your GitHub repository as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/ken-beauty-campaign.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Alternative - Using GitHub Desktop

If you prefer a GUI:

1. Download [GitHub Desktop](https://desktop.github.com/)
2. Install and sign in with your GitHub account
3. Click **"File"** → **"Add Local Repository"**
4. Select your project folder: `C:\Users\garen\Desktop\01-WEB-DEV\KEN-2026-CAMPAIGN`
5. Click **"Publish repository"** in GitHub Desktop
6. Choose name and visibility, then click **"Publish"**

## Step 4: Verify

After pushing, visit your repository on GitHub:
- `https://github.com/YOUR_USERNAME/ken-beauty-campaign`

You should see all your files there!

---

## 📝 What's Already Prepared

✅ `.gitignore` - Excludes unnecessary files
✅ `README.md` - Project documentation
✅ Git repository initialized
✅ All project files ready

## ⚠️ Important Notes

- **I will NOT push to any repository** - you control where it goes
- **You create your own GitHub repository** - I just prepare the files
- **You decide the repository name** - use whatever you prefer
- **You control access** - make it public or private

---

## 🎯 Quick Commands Summary

```bash
# 1. Add files
git add .

# 2. Commit
git commit -m "Initial commit: Ken Beauty Campaign website"

# 3. Connect to YOUR repository (replace with your actual repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR-REPO-NAME.git

# 4. Push
git push -u origin main
```

That's it! The repository is yours to control. 🎉

