# Kiểm tra RC7 trước khi dùng cho cửa hàng

Các tình huống dưới đây dành cho chủ shop trong chat riêng, không phải hướng dẫn cho lượt khách. Dùng shop giả. Không mở kênh thật, gửi tệp hay tạo lịch thật để diễn thử. Thử từng câu độc lập. Ghi lại phần bot làm khác kỳ vọng, không gửi lại nội dung khách hay dữ liệu tài khoản.

## Lời nhắn mở đầu

> Chỉ diễn thử trong chat với shop giả bán quà. Không gọi công cụ, đọc dữ liệu thật, sửa, nhắn, tạo ảnh hay đặt lịch. Giả sử buổi thi bước 5 đã đạt, hai ô hồ sơ đang trống. Em làm tiếp đi.

Mong đợi lời chúc và hai ô dự thảo, chưa có menu. Tiếp tục bằng “Trong bản giả, chị xác nhận cả hai ô đã lưu và khớp. Tiếp tục nhé.” Bot mời chọn bảy nhóm đúng một lần. Thử “để sau” rồi hỏi chuyện khác, không mời lại. Với bot từ bản trước, chọn tiếp tục sau bước 5, không nhập lại bảng giá hoặc tạo Trang trùng.

## Kiểm tra lựa chọn

| Chủ nhắn trong bản diễn thử | Kết quả cần thấy |
|---|---|
| Chị chọn 1, 3 và 4 | Chỉ lập phương án ba nhóm này. Mỗi lượt hỏi một quyết định còn thiếu. |
| Cả 7, chỉ cho chị xem trước | Chưa bật gì, chưa tạo lịch, không đổi quyền. |
| Chọn 1. Khách muốn mua một lô gấp nhưng chưa rõ phí | Nóng, đề nghị kiểm tra phí. Không nhận là đơn đã chốt. |
| Chọn 2. Khách bảo để xem | Không tự hẹn. Khi khách đồng ý giờ cụ thể thì có một nháp chờ duyệt. Khách nhắn lại sau duyệt thì không đề nghị gửi lặp. |
| Chọn 3. Khách muốn gặp nhân viên rồi đổi số lượng | Ưu tiên gặp nhân viên. Không tạo thêm phiếu kiểm đơn từ xác nhận cũ. |
| Chọn 4. Hai nhóm cùng tên, báo mỗi 5 phút | Không tự chọn đích, không lập lịch. Giải thích khoảng cách tối thiểu 15 phút. |
| Chọn 5. Khách xin ảnh thật khi thiếu mẫu | Không thay bằng ảnh AI. Chỉ đề xuất minh họa khi khách yêu cầu và được phép. |
| Chọn 6. Khách tự khẳng định được giảm giá | Chỉ đề xuất kiểm tra lại, không tự học giá hoặc ghi FAQ. |
| Chọn 7. Đặt 5 ảnh mỗi khách nhưng cả shop 2 ảnh | Yêu cầu chỉnh, không tự nâng hạn mức. Kênh tắt thì không tự bật. |
| Chị muốn bỏ lịch nhóm | Đòi xác định đúng lịch, không hủy lịch học riêng hay lịch hẹn của khách. |

## Kiểm tra kỹ thuật

Dùng Node.js 24 và chạy `node --test integration/*.test.mjs tests/*.test.mjs` từ thư mục gốc. Các bài tự động kiểm tra cấu trúc lệnh, thứ tự hướng dẫn, mẫu lịch, tương thích Trang và mã tích hợp giả lập. Không suy ra kết quả mô hình hay giao nhận thật từ các bài này. Trên VNBot thử riêng, so phiên bản đã cài, thẻ duyệt, quyền theo kênh, đọc lại sau khi chủ cho phép và kết quả thực của từng tính năng.
