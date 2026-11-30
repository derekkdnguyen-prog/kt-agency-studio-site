# Hướng dẫn cho team: tải ảnh và sửa chữ trên trang KT

Mọi việc dưới đây làm ngay trên trang github.com, không cần cài gì. Sau khi lưu, trang web tự cập nhật trong khoảng một đến hai phút.

## 1. Tải ảnh lên

1. Mở kho mã trên GitHub, bấm vào thư mục `images`.
2. Bấm **Add file → Upload files**, kéo ảnh vào.
3. Tên file phải đúng y như bảng dưới (chữ thường, đuôi `.jpg`). Sai tên thì ảnh không hiện.
4. Bấm **Commit changes**.

Muốn đổi ảnh: tải ảnh mới lên với cùng tên, GitHub sẽ ghi đè ảnh cũ.

| Tên file | Hiện ở đâu | Khổ ảnh | Kích thước nên dùng |
|---|---|---|---|
| `hero.jpg` | Ảnh nền lớn ở đầu trang | ngang | 2400 × 1400 |
| `closing.jpg` | Ảnh nền khối "Đặt lịch gọi" cuối trang | ngang | 2400 × 1400 |
| `logo-1.png` … `logo-5.png` | Hàng logo khách dưới đầu trang | nền trong suốt | cao 120 px |
| `tab-agency.jpg`, `tab-studio.jpg`, `tab-web.jpg`, `tab-ads.jpg`, `tab-care.jpg` | Ảnh trong năm tab dịch vụ | ngang 3:2 | 1600 × 1070 |
| `bento-1.jpg` | Ô "Một buổi chụp là đủ để bắt đầu" | ngang 3:2 | 1200 × 800 |
| `studio-portraits.jpg` | Chụp hình · Chân dung | đứng 4:5 | 1000 × 1250 |
| `studio-branding.jpg` | Chụp hình · Thương hiệu và chân dung công việc | đứng 4:5 | 1000 × 1250 |
| `studio-fashion.jpg` | Chụp hình · Thời trang và tạp chí | đứng 4:5 | 1000 × 1250 |
| `studio-couples.jpg` | Chụp hình · Cặp đôi và đính hôn | đứng 4:5 | 1000 × 1250 |
| `studio-family.jpg` | Chụp hình · Gia đình | đứng 4:5 | 1000 × 1250 |
| `studio-wedding.jpg` | Chụp hình · Cưới và cầu hôn | đứng 4:5 | 1000 × 1250 |
| `work-1.jpg`, `work-2.jpg`, `work-3.jpg` | Tác phẩm | ngang 16:9 | 1600 × 900 |

Lưu ý về ảnh:

- `hero.jpg` và `closing.jpg` có chữ trắng đè lên, nên chọn ảnh tối hoặc có vùng trống bên trái.
- Logo khách chỉ đăng khi khách đã đồng ý. Trang tự chuyển logo sang màu trắng.
- Mỗi ảnh nên dưới 500 KB để trang tải nhanh. Xuất JPG chất lượng khoảng 80%.
- Chỉ dùng ảnh KT chụp và khách đã đồng ý cho đăng.

## 2. Sửa chữ

1. Mở file `index.html`, bấm biểu tượng cây bút (Edit).
2. Mỗi câu có hai bản nằm cạnh nhau: tiếng Việt trong `data-vi="..."`, tiếng Anh nằm giữa `>` và `<`. Ví dụ:

   ```html
   <h3 data-vi="Tên khách 1">Client name 1</h3>
   ```

   Sửa cả hai bản. Không xoá dấu `<`, `>` hay dấu nháy `"`.
3. Bấm **Commit changes**.

Những chỗ đang chờ nội dung thật:

- Mục **Tác phẩm**: `Client name 1`, `2`, `3` và dòng mô tả bên dưới.
- Mục **Khách nói gì**: ba ô lời nhận xét. Chỉ điền lời thật của khách.
- Mọi con số giá ở mục **Giá** phải do Derek duyệt trước khi đổi.

## 3. Sửa thông tin liên hệ

Mở `site-config.js`, điền link đặt lịch, email, số điện thoại, Instagram vào giữa hai dấu nháy. Khi đã có link đặt lịch hoặc email, mọi nút "Book a call" tự trỏ về đó.

## 4. Không sửa

`styles.css` và `app.js` là phần giao diện và mã chạy. Cần đổi thì báo Derek.
