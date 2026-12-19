#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Công cụ tải video TikTok / YouTube bằng cách dán link.
- Dán link (kể cả đoạn chữ chia sẻ có chứa link) -> bấm TẢI VIDEO -> file MP4 về máy.
- Chạy giao diện:  python TaiVideo.py
- Chạy dòng lệnh:  python TaiVideo.py <link> [720|1080|best|mp3] [thư_mục]
"""
import os
import re
import shutil
import subprocess
import sys
import threading
import traceback
from pathlib import Path

APP_NAME = "TaiVideoTikTokYoutube"
URL_RE = re.compile(r"https?://[^\s\"'<>]+", re.IGNORECASE)


def extract_url(text: str) -> str:
    """Lấy link đầu tiên trong đoạn chữ thầy dán (link chia sẻ hay kèm chữ)."""
    if not text:
        return ""
    m = URL_RE.search(text.strip())
    if not m:
        return text.strip()
    return m.group(0).rstrip(").,;]}\u3002")


def is_supported(url: str) -> bool:
    u = url.lower()
    return any(
        d in u
        for d in (
            "tiktok.com",
            "youtube.com",
            "youtu.be",
            "youtube-nocookie.com",
        )
    )


def ensure_yt_dlp(log=lambda s: None):
    """Nạp yt-dlp; chưa có thì tự cài bằng pip rồi nạp lại."""
    try:
        import yt_dlp  # noqa: F401

        return yt_dlp
    except ImportError:
        log("Chưa có bộ tải yt-dlp, đang tự cài (chỉ lần đầu, cần Internet)...")
        subprocess.check_call(
            [sys.executable, "-m", "pip", "install", "--upgrade", "yt-dlp", "yt-dlp-ejs"]
        )
        import importlib

        importlib.invalidate_caches()
        import yt_dlp

        return yt_dlp


def format_selector(quality: str) -> str:
    has_ffmpeg = shutil.which("ffmpeg") is not None
    if quality == "mp3":
        return "ba/b"
    if not has_ffmpeg:
        # Không có ffmpeg thì chỉ lấy được file hình+tiếng gộp sẵn (thường 360p với YouTube,
        # TikTok thì vẫn nét). Cài ffmpeg bằng 1_CAI_DAT.bat để tải 720p/1080p.
        if quality in ("720", "1080"):
            h = quality
            return f"b[height<={h}][ext=mp4]/b[height<={h}]/b[ext=mp4]/b"
        return "b[ext=mp4]/b"
    if quality == "720":
        return (
            "bv*[height<=720][ext=mp4]+ba[ext=m4a]/"
            "bv*[height<=720]+ba/b[height<=720][ext=mp4]/b[height<=720]/b"
        )
    if quality == "1080":
        return (
            "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/"
            "bv*[height<=1080]+ba/b[height<=1080][ext=mp4]/b[height<=1080]/b"
        )
    return "bv*[ext=mp4]+ba[ext=m4a]/bv*+ba/b[ext=mp4]/b"


def friendly_error(err: Exception) -> str:
    s = str(err)
    low = s.lower()
    hints = []
    if "private" in low or "login" in low or "sign in" in low or "cookies" in low:
        hints.append(
            "Video có thể ở chế độ riêng tư hoặc cần đăng nhập. "
            "Hãy mở link trên trình duyệt kiểm tra xem xem được không."
        )
    if "not available in your country" in low or "geo" in low or "region" in low:
        hints.append("Video bị khóa theo khu vực.")
    if "unsupported url" in low or "no video" in low or "unable to extract" in low:
        hints.append(
            "Link chưa đúng hoặc nền tảng vừa đổi cách phát. "
            "Thầy bấm nút 'Cập nhật bộ tải' rồi thử lại."
        )
    if "timed out" in low or "network" in low or "connection" in low:
        hints.append("Mạng chập chờn, thầy thử lại sau ít phút.")
    if "ffmpeg" in low:
        hints.append("Thiếu ffmpeg để ghép hình và tiếng. Thầy chạy 1_CAI_DAT.bat một lần.")
    base = "Tải chưa được. " + (" ".join(hints) if hints else "")
    return (base + "\nChi tiết lỗi: " + s[:600]).strip()


class Downloader:
    def __init__(self, log, progress):
        self.log = log
        self.progress = progress  # progress(percent_float_or_None, text)
        self.cancelled = False
        self.final_path = None

    def _hook(self, d):
        if self.cancelled:
            raise RuntimeError("Đã hủy theo yêu cầu.")
        status = d.get("status")
        if status == "downloading":
            total = d.get("total_bytes") or d.get("total_bytes_estimate")
            done = d.get("downloaded_bytes") or 0
            pct = (done * 100.0 / total) if total else None
            speed = d.get("speed")
            eta = d.get("eta")
            parts = []
            if pct is not None:
                parts.append(f"{pct:.1f}%")
            if speed:
                parts.append(f"{speed/1024/1024:.2f} MB/s")
            if eta is not None:
                parts.append(f"còn khoảng {eta} giây")
            self.progress(pct, "Đang tải... " + " · ".join(parts))
        elif status == "finished":
            self.final_path = d.get("filename")
            self.progress(100.0, "Tải xong phần dữ liệu, đang hoàn thiện file...")

    def download(self, url: str, quality: str, out_dir: Path) -> Path:
        try:
            return self._download_once(url, quality, out_dir, nocheck=False)
        except Exception as e:
            # Mạng trường có bộ lọc chứng chỉ hay gây lỗi SSL; video công khai,
            # không gửi mật khẩu nên thử lại 1 lần bỏ kiểm chứng chỉ, báo rõ trong nhật ký.
            if 'certificate' in str(e).lower() and not self.cancelled:
                self.log('Mạng báo lỗi chứng chỉ SSL, đang thử lại theo cách dự phòng...')
                return self._download_once(url, quality, out_dir, nocheck=True)
            raise

    def _download_once(self, url: str, quality: str, out_dir: Path, nocheck: bool) -> Path:
        yt_dlp = ensure_yt_dlp(self.log)
        out_dir.mkdir(parents=True, exist_ok=True)
        if quality != "mp3" and shutil.which("ffmpeg") is None:
            self.log(
                "Lưu ý: máy chưa có ffmpeg nên YouTube có thể chỉ tải được bản 360p. "
                "Chạy 1_CAI_DAT.bat một lần để tải nét 720p/1080p."
            )
        opts = {
            "format": format_selector(quality),
            "outtmpl": str(out_dir / "%(title).120B [%(id)s].%(ext)s"),
            "windowsfilenames": True,
            "noplaylist": True,  # dán link video trong danh sách phát vẫn chỉ tải 1 video đó
            "progress_hooks": [self._hook],
            "quiet": True,
            "noprogress": True,
            "no_warnings": True,
            "retries": 5,
            "fragment_retries": 5,
            "concurrent_fragment_downloads": 4,
            "merge_output_format": "mp4",
            "nocheckcertificate": nocheck,
        }
        # YouTube bản mới cần bộ chạy JavaScript (deno/node) mới lấy đủ định dạng nét.
        for rt in ("deno", "node"):
            exe = shutil.which(rt)
            if exe:
                opts["js_runtimes"] = {rt: {"path": exe}}
                break
        if quality == "mp3":
            opts["postprocessors"] = [
                {
                    "key": "FFmpegExtractAudio",
                    "preferredcodec": "mp3",
                    "preferredquality": "192",
                }
            ]
        self.log(f"Đang kiểm tra link: {url}")
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(url, download=False)
            title = info.get("title") or "(không có tiêu đề)"
            dur = info.get("duration")
            dur_txt = ""
            if dur:
                dur_txt = f" · dài {int(dur)//60}:{int(dur)%60:02d}"
            self.log(f"Video: {title}{dur_txt}")
            self.log(f"Kênh: {info.get('uploader') or info.get('channel') or 'UNKNOWN'}")
            info = ydl.extract_info(url, download=True)
            # Đường dẫn file thật sau khi ghép/chuyển đổi
            path = None
            for rd in info.get("requested_downloads") or []:
                if rd.get("filepath"):
                    path = rd["filepath"]
            if not path:
                path = ydl.prepare_filename(info)
                if quality == "mp3":
                    path = str(Path(path).with_suffix(".mp3"))
                elif Path(path).suffix.lower() != ".mp4" and Path(path).with_suffix(".mp4").exists():
                    path = str(Path(path).with_suffix(".mp4"))
        p = Path(path)
        if not p.exists():
            # Tìm file mới nhất trong thư mục đích làm dự phòng
            files = sorted(out_dir.glob("*"), key=lambda x: x.stat().st_mtime, reverse=True)
            if files:
                p = files[0]
        if not p.exists():
            raise RuntimeError("Bộ tải báo xong nhưng không thấy file trên máy.")
        size_mb = p.stat().st_size / 1024 / 1024
        self.log(f"XONG: {p.name} ({size_mb:.1f} MB)")
        self.log(f"Thư mục: {p.parent}")
        self.progress(100.0, f"Tải xong: {p.name} ({size_mb:.1f} MB)")
        return p


def default_out_dir() -> Path:
    return Path.home() / "Downloads" / "Video_Tai_Ve"


def run_cli(argv) -> int:
    url = extract_url(argv[1])
    quality = argv[2] if len(argv) > 2 else "720"
    out_dir = Path(argv[3]) if len(argv) > 3 else default_out_dir()
    if quality not in ("720", "1080", "best", "mp3"):
        print("Chất lượng chỉ nhận: 720 | 1080 | best | mp3")
        return 2
    if not url.startswith("http"):
        print("Link không hợp lệ.")
        return 2
    dl = Downloader(print, lambda pct, txt: print(txt))
    try:
        p = dl.download(url, quality, out_dir)
    except Exception as e:  # noqa: BLE001
        print(friendly_error(e))
        return 1
    print(f"FILE={p}")
    return 0


def run_gui() -> int:
    import tkinter as tk
    from tkinter import filedialog, messagebox, ttk

    root = tk.Tk()
    root.title("Tải video TikTok / YouTube — dán link là tải")
    root.geometry("820x580")
    root.minsize(640, 480)

    state = {"downloader": None, "busy": False, "last_file": None}

    tk.Label(
        root,
        text="DÁN LINK TIKTOK HOẶC YOUTUBE VÀO Ô DƯỚI, RỒI BẤM TẢI VIDEO",
        font=("Segoe UI", 13, "bold"),
    ).pack(padx=14, pady=(14, 8), anchor="w")

    link_var = tk.StringVar()
    link_entry = tk.Entry(root, textvariable=link_var, font=("Segoe UI", 12))
    link_entry.pack(padx=14, fill="x", ipady=6)
    link_entry.focus_set()

    row = tk.Frame(root)
    row.pack(padx=14, pady=8, fill="x")

    def paste_link():
        try:
            txt = root.clipboard_get()
        except tk.TclError:
            txt = ""
        if txt:
            link_var.set(extract_url(txt) or txt.strip())
            link_entry.focus_set()
        else:
            messagebox.showinfo("Chưa có link", "Bộ nhớ tạm đang trống. Thầy sao chép link video trước.")

    tk.Button(row, text="Dán link", font=("Segoe UI", 11), command=paste_link).pack(side="left")
    tk.Button(
        row, text="Xóa ô link", font=("Segoe UI", 11), command=lambda: link_var.set("")
    ).pack(side="left", padx=8)

    quality_row = tk.Frame(root)
    quality_row.pack(padx=14, pady=(0, 8), fill="x")
    tk.Label(quality_row, text="Chất lượng:", font=("Segoe UI", 11)).pack(side="left", padx=(0, 4))
    quality_var = tk.StringVar(value="720")
    for label, val in (
        ("720p (nhẹ, chiếu TV)", "720"),
        ("1080p (nét hơn)", "1080"),
        ("Cao nhất", "best"),
        ("Chỉ tiếng MP3", "mp3"),
    ):
        tk.Radiobutton(quality_row, text=label, value=val, variable=quality_var, font=("Segoe UI", 10)).pack(
            side="left"
        )

    folder_row = tk.Frame(root)
    folder_row.pack(padx=14, fill="x")
    tk.Label(folder_row, text="Lưu vào:", font=("Segoe UI", 11)).pack(side="left")
    folder_var = tk.StringVar(value=str(default_out_dir()))
    tk.Entry(folder_row, textvariable=folder_var, font=("Segoe UI", 10)).pack(
        side="left", fill="x", expand=True, padx=6, ipady=3
    )

    def choose_folder():
        d = filedialog.askdirectory(initialdir=folder_var.get() or str(Path.home()))
        if d:
            folder_var.set(d)

    tk.Button(folder_row, text="Chọn thư mục", command=choose_folder).pack(side="left")

    status_var = tk.StringVar(value="Sẵn sàng. Thầy dán link rồi bấm nút xanh TẢI VIDEO.")
    tk.Label(root, textvariable=status_var, font=("Segoe UI", 11), wraplength=720, justify="left").pack(
        padx=14, pady=(10, 4), anchor="w"
    )
    bar = ttk.Progressbar(root, maximum=100)
    bar.pack(padx=14, fill="x")

    log_box = tk.Text(root, height=10, font=("Consolas", 9), wrap="word")
    log_box.pack(padx=14, pady=10, fill="both", expand=True)

    def log(msg):
        root.after(0, lambda: (log_box.insert("end", str(msg) + "\n"), log_box.see("end")))

    def progress(pct, txt):
        def _set():
            status_var.set(txt)
            if pct is not None:
                bar["value"] = max(0, min(100, pct))

        root.after(0, _set)

    btn_row = tk.Frame(root)
    btn_row.pack(padx=14, pady=(0, 14), fill="x")

    download_btn = tk.Button(
        btn_row,
        text="TẢI VIDEO",
        font=("Segoe UI", 14, "bold"),
        bg="#1a7f37",
        fg="white",
        padx=28,
        pady=8,
    )
    download_btn.pack(side="left")

    cancel_btn = tk.Button(btn_row, text="Hủy tải", font=("Segoe UI", 11), state="disabled")
    cancel_btn.pack(side="left", padx=8)

    def open_folder():
        folder = Path(folder_var.get() or default_out_dir())
        folder.mkdir(parents=True, exist_ok=True)
        if sys.platform.startswith("win"):
            os.startfile(str(folder))  # noqa: S606
        elif sys.platform == "darwin":
            subprocess.Popen(["open", str(folder)])
        else:
            subprocess.Popen(["xdg-open", str(folder)])

    tk.Button(btn_row, text="Mở thư mục chứa video", font=("Segoe UI", 11), command=open_folder).pack(
        side="left", padx=8
    )

    def update_tool():
        if state["busy"]:
            return

        def work():
            log("Đang cập nhật bộ tải yt-dlp lên bản mới nhất...")
            try:
                subprocess.check_call(
                    [sys.executable, "-m", "pip", "install", "--upgrade", "yt-dlp", "yt-dlp-ejs"]
                )
                log("Cập nhật xong. Thầy tải lại video.")
                progress(0, "Cập nhật bộ tải xong.")
            except Exception as e:  # noqa: BLE001
                log(friendly_error(e))

        threading.Thread(target=work, daemon=True).start()

    tk.Button(btn_row, text="Cập nhật bộ tải", font=("Segoe UI", 11), command=update_tool).pack(
        side="right"
    )

    def set_busy(busy):
        state["busy"] = busy
        download_btn.config(state="disabled" if busy else "normal")
        cancel_btn.config(state="normal" if busy else "disabled")

    def start_download():
        url = extract_url(link_var.get())
        if not url.startswith("http"):
            messagebox.showwarning("Thiếu link", "Thầy dán link TikTok hoặc YouTube vào ô trên trước.")
            return
        if not is_supported(url):
            ok = messagebox.askyesno(
                "Link ngoài TikTok/YouTube",
                "Link này không phải TikTok/YouTube. Công cụ vẫn thử tải được nhiều trang khác. Thầy có muốn thử không?",
            )
            if not ok:
                return
        link_var.set(url)
        bar["value"] = 0
        set_busy(True)
        dl = Downloader(log, progress)
        state["downloader"] = dl
        out_dir = Path(folder_var.get() or default_out_dir())
        quality = quality_var.get()

        def work():
            try:
                p = dl.download(url, quality, out_dir)
                state["last_file"] = p
                root.after(0, lambda: messagebox.showinfo("Tải xong", f"Đã tải xong:\n{p}"))
            except Exception as e:  # noqa: BLE001
                msg = friendly_error(e)
                log(msg)
                progress(0, "Tải chưa được, xem dòng báo lỗi ở dưới.")
                root.after(0, lambda: messagebox.showerror("Tải chưa được", msg))
            finally:
                root.after(0, lambda: set_busy(False))

        threading.Thread(target=work, daemon=True).start()

    download_btn.config(command=start_download)
    cancel_btn.config(
        command=lambda: state["downloader"] and setattr(state["downloader"], "cancelled", True)
    )
    link_entry.bind("<Return>", lambda _e: start_download())
    # Mở công cụ là tự dán link nếu bộ nhớ tạm đang có link TikTok/YouTube
    try:
        clip = root.clipboard_get()
        u = extract_url(clip)
        if u.startswith("http") and is_supported(u):
            link_var.set(u)
            status_var.set("Đã tự dán link trong bộ nhớ tạm. Thầy bấm TẢI VIDEO là xong.")
    except Exception:
        pass

    root.mainloop()
    return 0


if __name__ == "__main__":
    try:
        if len(sys.argv) > 1:
            raise SystemExit(run_cli(sys.argv))
        raise SystemExit(run_gui())
    except SystemExit:
        raise
    except Exception:  # noqa: BLE001
        err = traceback.format_exc()
        try:
            Path(__file__).with_name("loi_cong_cu.txt").write_text(err, encoding="utf-8")
        except Exception:
            pass
        print(err)
        raise SystemExit(1)
