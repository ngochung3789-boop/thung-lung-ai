@echo off
chcp 65001 >nul
title Cai dat cong cu Tai Video TikTok YouTube
echo ================================================
echo  CAI DAT CONG CU TAI VIDEO TIKTOK / YOUTUBE
echo  Chi chay 1 lan duy nhat. Can Internet.
echo ================================================
echo.
where py >nul 2>nul
if errorlevel 1 (
  echo Dang cai Python bang winget...
  winget install -e --id Python.Python.3.12 --accept-source-agreements --accept-package-agreements
) else (
  echo Da co Python.
)
echo.
where ffmpeg >nul 2>nul
if errorlevel 1 (
  echo Dang cai ffmpeg de ghep hinh va tieng 720p/1080p...
  winget install -e --id Gyan.FFmpeg --accept-source-agreements --accept-package-agreements
) else (
  echo Da co ffmpeg.
)
echo.
where deno >nul 2>nul
if errorlevel 1 (
  echo Dang cai deno de YouTube cho tai ban net...
  winget install -e --id DenoLand.Deno --accept-source-agreements --accept-package-agreements
) else (
  echo Da co deno.
)
echo.
echo Dang cai bo tai yt-dlp...
py -3 -m pip install --upgrade yt-dlp yt-dlp-ejs
if errorlevel 1 python -m pip install --upgrade yt-dlp yt-dlp-ejs
echo.
echo XONG. Bay gio bam dup vao 2_CHAY_CONG_CU.bat de dung.
echo Neu vua cai Python/ffmpeg xong ma bao loi, hay dong cua so nay,
echo mo lai 1_CAI_DAT.bat mot lan nua roi chay cong cu.
pause
