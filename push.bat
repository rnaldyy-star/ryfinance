@echo off
cd /d "%~dp0"
set /p URL=Tempel alamat repo GitHub (contoh https://github.com/NAMAKAMU/ryfinance.git): 
if not exist .git git init
git branch -M main
git add index.html app.js data.js gaya.css sw.js manifest.webmanifest ikon-192.png ikon-512.png
git commit -m "RY FINANCE"
git remote remove origin 2>nul
git remote add origin %URL%
git push -u origin main
pause
