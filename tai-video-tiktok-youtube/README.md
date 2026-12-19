# Tải video TikTok / YouTube — dán link là tải

Công cụ Windows cho giáo viên: dán link video TikTok hoặc YouTube, bấm nút
**TẢI VIDEO**, file MP4 tự lưu vào máy để chiếu trên TV lớp học, không cần
mạng lúc dạy.

## Tải công cụ về máy

1. Bấm nút xanh **Code** ở đầu trang này, chọn **Download ZIP**.
2. Giải nén file ZIP vừa tải.
3. Lần đầu: bấm đúp **1_CAI_DAT.bat**, chờ cài xong
   (tự cài Python, ffmpeg, deno và bộ tải yt-dlp; cần Internet, chỉ làm 1 lần).
4. Từ lần sau: bấm đúp **2_CHAY_CONG_CU.bat** để mở công cụ.

## Cách dùng

1. Sao chép link video TikTok hoặc YouTube.
2. Dán vào ô trên cùng của công cụ (hoặc bấm nút **Dán link**;
   dán cả đoạn chữ chia sẻ có chứa link cũng được).
3. Chọn chất lượng: **720p** mặc định (nhẹ, đủ nét chiếu TV),
   hoặc 1080p / Cao nhất / Chỉ tiếng MP3.
4. Bấm nút xanh **TẢI VIDEO**. Xong bấm **Mở thư mục chứa video**
   (mặc định lưu ở `Downloads\Video_Tai_Ve`).

## Khi tải không được

- Bấm nút **Cập nhật bộ tải** trong công cụ rồi thử lại
  (TikTok/YouTube hay đổi cách phát, bộ tải cần bản mới nhất).
- Video riêng tư, video cần đăng nhập, video khóa khu vực thì không tải được.
- YouTube chỉ ra 360p: máy thiếu ffmpeg, chạy lại **1_CAI_DAT.bat**.

## Lưu ý

- Chỉ tải video bạn có quyền sử dụng cho việc dạy học; ghi nguồn kênh
  khi chiếu trên lớp.
- TikTok: bản tải về thường không có logo chèn, tùy nguồn video.
- Muốn đóng gói thành 1 file EXE duy nhất: chạy **3_DONG_GOI_EXE.bat**
  (không bắt buộc).
