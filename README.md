# AI Sales CRM Pro · 3.0.0 RC2
Bản thử theo đặc tả VNBot 0.8.0 do nhóm phát triển cung cấp. Không nâng cấp tự động bot cũ. Không kèm máy chủ, Docker hoặc bộ đăng nhập Zalo.
## Dùng thử
Đây là gói mã nguồn. Giải nén, đặt plugin.json, commands và skills ngay gốc repo plugin riêng dùng thử. Dùng chức năng cài từ GitHub khi bản VNBot hỗ trợ. Kiểm tra thấy bốn lệnh và sáu kỹ năng. Không giả định thả ZIP sẽ cài. Nếu chỉ thử lời dẫn, đưa nội dung commands/cai-ban-hang.md cho bot chủ và yêu cầu mô phỏng, chưa ghi. Chưa cài kỹ năng thì khách chưa dùng được.
Nhắn “Cài cho chị”. Chọn nhóm, chọn Nhanh hoặc Drive, duyệt hồ sơ, thử câu trả lời, duyệt thay đổi, kiểm tra kết quả. Không cài chồng bản cũ trên shop đang chạy trước khi thử riêng. Dùng shop thử chưa bật trả lời. Kỹ năng cũ trùng tên cần so trước khi thay. Không có thao tác gửi tự động trong gói.
## Sau cài
“Lưu lâu dài trên Drive”, “Cập nhật bảng giá”, “Làm bàn bán hàng”, “Rà soát tuần này”. Nếu lệnh phụ không được nạp, gọi đúng lệnh đã cài, giữ nguyên bước đang làm. Bản nguồn Drive không tự thay đổi câu trả lời. Quyền Drive chỉ dành cho công việc chủ yêu cầu. Shop giữ bản đã duyệt kể cả khi ngắt Drive. Rà hạn giá định kỳ.
Trang tra cứu mẫu ở page/ban-hang.jsx và trong lệnh trang-ban-hang. Cửa hàng gốc phụ trách khách, phê duyệt, trạng thái trả lời. Mẫu không có nút bật tắt giả. Kho ARTICLES để chuẩn bị dữ liệu, chưa có tìm kho riêng. Không chuyển dữ liệu từ trí nhớ khách thành kiến thức chung.
## Kiểm thử trên máy thử trước phát hành
Thử hai kênh riêng, lặp lại lệnh, mất quyền Drive, 51 dòng, bảng vượt phạm vi, tài liệu mâu thuẫn, giữ nguyên cấu hình cũ, trả lời có và không có giá, tệp chỉ gửi, dữ liệu riêng, Trang không có quyền. Kiểm tra trên 0.8.0 thật trước khi công bố hỗ trợ.

## Trang quản trị trong RC2
Chọn nhóm D hoặc nhắn “Tạo bàn bán hàng cho chị”. Trang dùng shop-customers và shop-actions chỉ đọc của chủ shop, thêm một bảng sản phẩm tùy chọn. Sáu mục gồm Tổng quan, Khách hàng, Việc cần duyệt, Sản phẩm, Kiến thức và Cấu hình. Số liệu có thể gồm nhiều kênh và chỉ phản ánh dòng được tải. Không tự gửi lại tin khi trạng thái chưa rõ. Cấu hình là hướng dẫn thao tác, không thay Cửa hàng gốc.
## Thử trên AN CHI
Giữ nguyên thiết lập cũ. Nhắn “Chỉ mô phỏng cài đặt, chưa lưu, không trả lời khách và không đổi trạng thái. So kỹ năng và nguồn hiện tại với đề xuất.” Kiểm tra Hàng và giá, tệp ảnh và các quyền từng tài khoản trước khi duyệt. Không nhận định bot đã tắt chỉ vì có lời nhắc, hãy xem công tắc thật.
## Tương tác Zalo
Thư mục integration là mã bổ sung dành cho bên vận hành, không được trình cài plugin thực thi. Chưa bật trên AN CHI. Không nhập khóa, không mở phiên khác. Xem integration/README.md để biết phần còn thiếu và cách thử giả lập.
