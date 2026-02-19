# Push this project to GitHub

Repo: **https://github.com/Siddhu200321/NETFLEX-.git**

## 1. Install Git (if needed)

- Download: https://git-scm.com/download/win  
- Run the installer and restart your terminal/Cursor.

## 2. Open terminal in project folder

```bash
cd "C:\Users\siddartha\Desktop\netflex project"
```

## 3. Run these commands

```bash
# Initialize git (if first time)
git init

# Add GitHub as remote (HTTPS – use PAT when prompted)
git remote add origin https://github.com/Siddhu200321/NETFLEX-.git

# Stage all files
git add .

# First commit
git commit -m "Initial commit: Netflex Netflix-style movie app"

# Push (use main or master depending on your default branch)
git branch -M main
git push -u origin main
```

If your default branch is **master** instead of **main**:

```bash
git push -u origin master
```

## 4. SSH key (if push asks for auth)

- If you see "Permission denied (publickey)", set up SSH with GitHub:  
  https://docs.github.com/en/authentication/connecting-to-github-with-ssh  
- Or use HTTPS instead:  
  `git remote set-url origin https://github.com/Siddhu200321/NETFLEX-.git`  
  Then push again (GitHub will ask for username + Personal Access Token).
