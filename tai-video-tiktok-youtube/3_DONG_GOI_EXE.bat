@echo off
chcp 65001 >nul
title Dong goi thanh file EXE (khong bat buoc)
cd /d "%~dp0"
echo Chi can chay file nay neu thay muon co 1 file EXE duy nhat.
py -3 -m pip install --upgrade yt-dlp yt-dlp-ejs pyinstaller
py -3 -m PyInstaller --onefile --windowed --name TaiVideoTikTokYoutube --collect-all yt_dlp src\TaiVideo.py
echo.
echo File EXE nam trong thu muc dist\TaiVideoTikTokYoutube.exe
echo Luu y: may chay EXE van nen co ffmpeg de tai YouTube 720p/1080p.
pause
