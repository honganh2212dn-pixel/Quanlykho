# QUẢN LÝ KHO PRO

Ứng dụng web/PWA tiếng Việt dành cho điện thoại Android, ưu tiên sử dụng offline.

## Chức năng hiện có
- Danh mục sản phẩm, mã hàng, đơn vị, tồn kho cảnh báo.
- Phiếu nhập: số lượng, đơn giá và chi phí riêng của lô hàng; chi phí riêng được cộng vào giá trị tồn kho.
- Phiếu xuất: kiểm tra tồn kho, tính doanh thu, giá vốn bình quân và lợi nhuận dự kiến.
- Ghi nhận chi phí chung và chi phí trực tiếp.
- Báo cáo doanh thu, giá vốn, chi phí, lợi nhuận; sao lưu/khôi phục JSON; xuất CSV mở bằng Excel.
- Dữ liệu lưu trong localStorage của trình duyệt trên thiết bị; cần sao lưu định kỳ.

## Chạy thử
Mở `index.html` trong trình duyệt hoặc triển khai thư mục này trên HTTPS để cài PWA từ trình duyệt Android (Thêm vào màn hình chính).

## Bản giao diện cập nhật
- Tinh chỉnh lại hệ thống thẻ, khoảng cách, nút bấm, biểu mẫu và thanh điều hướng cho màn hình Android.
- Đồng bộ cách tính lợi nhuận ròng: doanh thu trừ giá vốn, chi phí trực tiếp và chi phí chung.
- Đã tăng phiên bản cache PWA để trình duyệt tải giao diện mới sau khi triển khai.

## Lưu ý quan trọng
- Đây là bản PWA/web app, **chưa phải APK Android đã biên dịch**.
- Bản hiện tại có giao diện sáng xanh ngọc/trắng theo hướng thiết kế tham chiếu số 2, nhưng không phải bản sao pixel-perfect của ảnh mockup.
- Chi phí chung hiện được trừ trong lợi nhuận báo cáo, chưa tự động phân bổ vào giá vốn từng SKU. Chi phí riêng của lô nhập được cộng vào giá trị tồn kho.
- Dữ liệu chỉ nằm trên thiết bị/trình duyệt này; xóa dữ liệu trình duyệt có thể làm mất dữ liệu nếu chưa sao lưu.
