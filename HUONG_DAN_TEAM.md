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
| `sheet-01.jpg` … `sheet-06.jpg` | Bảng duyệt ảnh ở đầu trang (6 khung) | đứng 4:5 | 800 × 1000 |
| `sheet-04.jpg` | Khung được khoanh đỏ, và hiện lại ở thẻ "bài đăng" | đứng 4:5 | 800 × 1000 |
| `wide-1.jpg` | Ảnh ngang tràn màn hình giữa trang | ngang 21:9 | 2400 × 1030 |
| `studio-portraits.jpg` | Dịch vụ · Chân dung | đứng 4:5 | 800 × 1000 |
| `studio-branding.jpg` | Dịch vụ · Thương hiệu và chân dung công việc | đứng 4:5 | 800 × 1000 |
| `studio-fashion.jpg` | Dịch vụ · Thời trang và tạp chí | đứng 4:5 | 800 × 1000 |
| `studio-couples.jpg` | Dịch vụ · Cặp đôi và đính hôn | đứng 4:5 | 800 × 1000 |
| `studio-family.jpg` | Dịch vụ · Gia đình | đứng 4:5 | 800 × 1000 |
| `studio-wedding.jpg` | Dịch vụ · Cưới và cầu hôn | đứng 4:5 | 800 × 1000 |
| `work-1.jpg` | Tác phẩm · ô lớn bên trái | ngang 4:3 | 1600 × 1200 |
| `work-2.jpg`, `work-3.jpg` | Tác phẩm · hai ô nhỏ | ngang 3:2 | 1200 × 800 |

Lưu ý về ảnh:

- Sáu ảnh `sheet-01` đến `sheet-06` nên lấy từ **cùng một buổi chụp của một khách**, vì phần này kể chuyện "một buổi chụp, chọn một tấm, đăng lên". `sheet-04` là tấm đẹp nhất.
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
- Mọi con số giá ở mục **Giá** phải do Derek duyệt trước khi đổi.

## 3. Sửa thông tin liên hệ

Mở `site-config.js`, điền link đặt lịch, email, số điện thoại, Instagram vào giữa hai dấu nháy. Khi đã có link đặt lịch hoặc email, mọi nút "Book a call" tự trỏ về đó.

## 4. Không sửa

`styles.css` và `app.js` là phần giao diện và mã chạy. Cần đổi thì báo Derek.
