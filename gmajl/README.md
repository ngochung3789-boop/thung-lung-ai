# Gmajl — Hệ thống mail giả lập cho dạy Tin học lớp 6

Bản giả lập giao diện giống Gmail, dùng để dạy học sinh tạo tài khoản, đăng nhập, gửi/nhận thư trong lớp học. **Không phải Gmail thật, không gửi mail ra ngoài internet.**

- Địa chỉ: `@gmajl.com` (ví dụ `lop6a01@gmajl.com`)
- Mở file `index.html` là dùng được, không cần cài đặt, không cần máy chủ.

## Dùng thử nhanh

Tài khoản mẫu có sẵn trên máy lần đầu mở:

| Tài khoản | Mật khẩu |
|---|---|
| `admin@gmajl.com` | `Admin@123` |
| `banbe@gmajl.com` | `Banbe@123` |

## Bản v5 — có gì mới

1. **100+ tài khoản:** không còn giới hạn ngầm. Trong hộp thư, bấm **+ Tạo hàng loạt** ở thanh bên trái, nhập tiền tố + khoảng số, ví dụ `lop6a`, từ `1` đến `100` sẽ tạo `lop6a01@gmajl.com … lop6a100@gmajl.com` với cùng một mật khẩu chung. Tài khoản đã có sẵn sẽ được bỏ qua. Bấm **⬇ DS tài khoản** để xuất danh sách tài khoản + mật khẩu ra file CSV phát cho học sinh.
2. **Đính kèm không giới hạn số lượng, không giới hạn 2 MB/tệp:** tệp đính kèm và ảnh chèn trong thư được lưu dưới dạng ArrayBuffer trong **IndexedDB** của trình duyệt, còn localStorage chỉ giữ nội dung thư + thông tin tệp (tên, dung lượng, loại). Nhờ vậy một thư có thể đính kèm nhiều tệp lớn mà không làm đầy localStorage (~5 MB) như bản v4. Thư cũ từ bản v4 (đính kèm dạng dataURL) được tự chuyển sang IndexedDB khi mở bản v5 lần đầu.

## Giới hạn quan trọng cần biết

- **Dữ liệu chỉ nằm trên từng trình duyệt/máy.** GitHub Pages chỉ là chỗ để mở file, không có máy chủ đồng bộ. Học sinh A gửi thư cho học sinh B chỉ thấy được khi cả hai dùng **chung một trình duyệt trên cùng một máy** (đổi tài khoản trong menu góc phải). Mỗi học sinh dùng máy riêng thì mỗi máy có hộp thư riêng, không nhìn thấy thư của nhau.
- Dung lượng đính kèm thực tế phụ thuộc vào bộ nhớ trình duyệt trên máy đó (thường hàng trăm MB trở lên). Ghi chú dung lượng đã dùng hiện ở thanh bên trái trong hộp thư.

## Đẩy lên GitHub Pages

Repo này chứa sẵn `index.html` ở thư mục gốc. Bật Pages: vào repo trên GitHub → **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, /(root)** → Save. Link sẽ là `https://<tên-tài-khoản>.github.io/gmajl/`.
