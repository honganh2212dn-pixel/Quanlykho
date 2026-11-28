# QUẢN LÝ KHO PRO – Thời trang v5.1

Ứng dụng web offline-first cho cửa hàng quần áo, giày dép, đồ thu đông và phụ kiện.

## Cập nhật GitHub / Railway
- Bản v5.1 sửa menu “Thêm” và nâng cache Service Worker lên v6; khi deploy, trình duyệt sẽ ưu tiên tải bản mới từ máy chủ, chỉ dùng cache khi offline.
1. Sao lưu JSON từ bản đang chạy trước khi thay thế.
2. Giải nén ZIP và tải toàn bộ nội dung bên trong lên thư mục gốc repository (không tải thư mục cha).
3. Commit lên nhánh `main`, Railway sẽ tự deploy nếu Auto Deploy đang bật.
4. Mở web, tải lại trang; nếu giao diện cũ còn lưu, đóng tab cũ rồi mở lại hoặc xóa cache trang web.

## Tính năng
- 10 màn hình: Tổng quan, Sản phẩm, Nhập hàng, Xuất hàng, Chi phí, Tính giá bán, Báo cáo, Nhà cung cấp, Khách hàng, Cài đặt.
- Quản lý tồn riêng từng tổ hợp màu sắc + kích cỡ.
- Nhập/xuất đúng biến thể, không trừ nhầm màu/size.
- Giá vốn bình quân theo biến thể; chi phí riêng lô được cộng vào giá trị tồn.
- Sao lưu/khôi phục JSON, xuất tồn kho CSV.
- Lưu cục bộ trên thiết bị bằng localStorage key `kho-pro-v1`.

## Lưu ý dữ liệu
Dữ liệu cũ được đọc từ `kho-pro-v1`; sản phẩm cũ không có biến thể được chuyển thành biến thể `Mặc định / Mặc định`. Dữ liệu localStorage chỉ nằm trên từng trình duyệt/thiết bị, không tự đồng bộ giữa nhiều máy.
