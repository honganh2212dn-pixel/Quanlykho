# QUẢN LÝ KHO PRO – giao diện v3

Ứng dụng web offline-first, tối ưu Android, lưu dữ liệu trong localStorage với khóa `kho-pro-v1` để đọc dữ liệu từ bản trước.

## Cập nhật lên GitHub
1. Sao lưu dữ liệu trong ứng dụng cũ trước khi cập nhật.
2. Mở repository GitHub đang liên kết Railway.
3. Tải lên và ghi đè các tệp trong thư mục này ở đúng thư mục gốc đang được Railway triển khai: `index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`.
4. Commit vào nhánh `main`; Railway sẽ tự triển khai.
5. Sau khi deploy, mở web và tải lại. Nếu trình duyệt giữ bản cũ, đóng tab và mở lại hoặc xóa dữ liệu trang web/cache của website.

## Lưu ý dữ liệu
- Khóa lưu trữ giữ nguyên `kho-pro-v1`; không đổi domain hoặc xóa dữ liệu trình duyệt nếu muốn giữ dữ liệu cũ.
- Nên sao lưu JSON trước khi cập nhật.
- Nhà cung cấp mới được lưu thêm trong thuộc tính `suppliers`; dữ liệu cũ không có thuộc tính này vẫn được hỗ trợ.

## Các màn hình
Tổng quan, Sản phẩm, Nhập hàng, Xuất hàng, Chi phí, Tính giá bán, Báo cáo, Nhà cung cấp, Cài đặt (10 màn hình chức năng). 
