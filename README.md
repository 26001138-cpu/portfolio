# Portfolio cá nhân – Nguyễn Đức Trung

Website tĩnh gồm trang chủ, giới thiệu, danh sách dự án, sáu trang báo cáo con và trang tổng kết.

## Chạy thử trên máy
Mở `index.html` bằng trình duyệt. Không cần cài đặt framework hoặc build step.

## Triển khai Netlify
1. Giải nén thư mục ZIP.
2. Đăng nhập Netlify và chọn **Add new site → Deploy manually**.
3. Kéo thả toàn bộ thư mục `portfolio_duc_trung` (thư mục chứa `index.html`, `styles.css`, `projects/`, `assets/`).
4. Netlify tạo URL dạng `*.netlify.app`.

## Triển khai GitHub Pages
1. Tạo repository mới trên GitHub, ví dụ `portfolio`.
2. Upload toàn bộ nội dung bên trong thư mục này lên root repository.
3. Vào **Settings → Pages**.
4. Ở **Build and deployment**, chọn **Deploy from a branch**, branch `main`, folder `/ (root)`, rồi Save.
5. Website sẽ có địa chỉ dạng `https://TEN-GITHUB.github.io/portfolio/`.

## Triển khai cả hai
Có thể dùng cùng một thư mục mã nguồn để deploy lên Netlify và GitHub Pages. Mỗi nền tảng có URL riêng; cập nhật nội dung thì upload/push lại mã nguồn.

## Cấu trúc
- `index.html`: Trang chủ
- `about.html`: Giới thiệu
- `projects.html`: Danh sách sáu dự án
- `projects/`: Sáu trang báo cáo chi tiết
- `summary.html`: Tổng kết
- `assets/reports/`: Sáu file Word gốc
- `assets/images/`: Hình ảnh trích từ các báo cáo
- `styles.css`, `script.js`: Giao diện và tương tác

## Ghi chú
Nội dung hiển thị được trích xuất từ các file DOCX đã cung cấp. Các hình ảnh trong DOCX được đưa vào phần minh chứng ở cuối trang tương ứng. Nên kiểm tra lại bảng biểu, công thức hoặc bố cục đặc biệt sau khi triển khai; file Word gốc vẫn được giữ để tải xuống và đối chiếu.


## Ghi chú phiên bản chỉnh sửa
- Ảnh minh chứng trong từng báo cáo được đặt xen kẽ theo vị trí xuất hiện trong tài liệu Word, thay vì gom toàn bộ xuống cuối trang.
- Cuối mỗi báo cáo có điều hướng sang bài trước, bài tiếp theo; sau bài 6 chuyển đến trang Tổng kết.
- Avatar hiện dùng chữ viết tắt NT làm ảnh đại diện tạm. Có thể thay bằng ảnh cá nhân bằng cách đổi phần `brand-avatar` trong HTML thành thẻ ảnh và đặt ảnh trong `assets/images/`.
- Hồ sơ hiển thị lớp: K71 Tài năng Hoá học; giao diện dùng bảng màu pastel ấm, xanh lá làm màu chủ đạo.
