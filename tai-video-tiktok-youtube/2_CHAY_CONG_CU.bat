@echo off
chcp 65001 >nul
title Tai Video TikTok YouTube
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -c "import yt_dlp" >nul 2>nul
  if errorlevel 1 (
    echo Dang cai bo tai yt-dlp lan dau, cho it phut...
    py -3 -m pip install --upgrade yt-dlp yt-dlp-ejs
  )
  start "" pyw -3 "%~dp0src\TaiVideo.py"
  exit /b
)
where python >nul 2>nul
if not errorlevel 1 (
  python -c "import yt_dlp" >nul 2>nul
  if errorlevel 1 python -m pip install --upgrade yt-dlp yt-dlp-ejs
  start "" pythonw "%~dp0src\TaiVideo.py"
  exit /b
)
echo Chua co Python. Hay chay 1_CAI_DAT.bat truoc.
pause
