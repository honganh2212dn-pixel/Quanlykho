# QUẢN LÝ KHO PRO v4 – GitHub / Railway

## Cập nhật
1. Giải nén ZIP này.
2. Tải **toàn bộ nội dung bên trong** thư mục ZIP lên thư mục gốc repository GitHub đang kết nối Railway (không tải nguyên thư mục con).
3. Ghi đè `index.html`, `sw.js`, `manifest.webmanifest`, `icon.svg` nếu được hỏi.
4. Commit vào nhánh `main`; Railway sẽ tự triển khai khi Auto Deploy đang bật.

## Thiết kế
- Giao diện xanh đậm/xanh lá/vàng theo ảnh tham chiếu.
- Trang chủ có minh họa cửa hàng, thẻ KPI nhiều màu và biểu đồ.
- Danh sách sản phẩm dạng thẻ có hình minh họa biểu tượng.
- Thanh điều hướng 5 mục chính; nút Thêm mở 6 chức năng còn lại.
- Đủ 10 màn hình: Trang chủ, Sản phẩm, Nhập hàng, Xuất hàng, Chi phí, Tính giá bán, Báo cáo, Nhà cung cấp, Khách hàng, Cài đặt.

## Dữ liệu
Ứng dụng tiếp tục sử dụng localStorage key `kho-pro-v1`. Dữ liệu nằm trên từng trình duyệt/thiết bị. Nên xuất sao lưu JSON trước khi cập nhật.
