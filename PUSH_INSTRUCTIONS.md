# Push Netflex Project to GitHub

## ⚠️ SECURITY FIRST
**NEVER share your GitHub token in chat or commit it to files!**

## Steps to Push:

1. **Install Git** (if not installed):
   - Download: https://git-scm.com/download/win
   - Install and restart your terminal

2. **Open terminal in project folder**:
   ```bash
   cd "C:\Users\siddartha\Desktop\netflex project"
   ```

3. **Run these commands**:
   ```bash
   git init
   git remote add origin https://github.com/Siddhu200321/NETFLEX-.git
   git add .
   git commit -m "Initial commit: Netflex Netflix-style movie app"
   git branch -M main
   git push -u origin main
   ```

4. **When Git asks for credentials**:
   - **Username:** `Siddhu200321`
   - **Password:** Paste your **NEW** Personal Access Token (create at https://github.com/settings/tokens)
   - **DO NOT** use the token you shared in chat - it's compromised!

## Or use the batch file:
Double-click `push-to-github.bat` and enter your username + NEW token when prompted.
