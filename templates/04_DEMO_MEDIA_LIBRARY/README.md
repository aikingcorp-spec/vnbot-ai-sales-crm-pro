# Quản lý ảnh riêng cho shop

Mỗi dòng là một cặp mã hàng và tệp. Nếu nhiều mã dùng chung ảnh, dùng lại media_id, giữ đúng biến thể. Tên tệp chat và bí danh ảnh Trang là hai trường riêng. Không đưa bảng này vào danh mục công khai.

- share_policy nhận private (mặc định), page_only, customer_only hoặc both.
- approval_status chưa xác nhận hoặc quá hạn thì không dùng. Ghi người duyệt trong kho riêng.
- shop_file_name phải trùng tệp mà kênh được phép gửi. page_image_name là bí danh ảnh Trang, không phải đường dẫn Drive.
- version dùng để so thay đổi. Khi thu hồi phải kiểm tra riêng trên Trang và ở Cách chăm khách. Sửa bảng không tự thu hồi ảnh đã lưu.
