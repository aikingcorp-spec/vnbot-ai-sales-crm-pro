# AI Sales CRM Pro · 3.0.0 RC7

🌱 Chào sếp, em đến nhận việc đây ạ! Sếp cứ kể chuyện bán hàng, phần ghi chép để em lo nha.

**Bắt đầu** · Khi chủ nói “cài đi”, “cài cho chị” hoặc “training từ đầu”, dùng [hướng dẫn nhận việc](commands/cai-ban-hang.md). Xác nhận shop mới, tiếp quản hay phụ việc trước khi đọc dữ liệu. Nếu chủ đã chọn từ đầu, giới thiệu bốn sở trường cơ bản. Không chọn cửa hàng có sẵn thay chủ.

**Bản thử cho VNBot 0.8.0** · Gói hướng dẫn bot sử dụng công cụ VNBot đã cấp. Không cần máy chủ riêng cho bảy nhóm bên dưới. Khả năng thực hiện phụ thuộc phiên bản, kênh và quyền. Chưa thử trên tài khoản thật. Xem trước trong môi trường thử trước khi cập nhật bộ kỹ năng đang phục vụ khách.

## Sau bước 5

1. Chủ shop thử tư vấn và xác nhận đạt. Bot chúc mừng và trình hai ô [Chỉ dẫn và Mục đích](commands/ho-so-tro-ly.md).
2. Chủ duyệt, bot ghi rồi đọc lại từng ô của chính mình. Nếu thiếu quyền thì hướng dẫn chủ tự ghép và xác nhận từng ô.
3. Chỉ khi cả hai ô đã xác minh, bot mới mời [chọn thêm việc](commands/nang-cao.md) một lần. Nhận tên nhóm, số, “cả 7” hoặc “để sau”. Chọn chỉ lập phương án. Lịch, kênh, Trang và đích gửi cần duyệt riêng. Cài cơ bản không tự bật các mục này.

| Nhóm | Chủ shop nhận được | Điều kiện |
|---|---|---|
| 1 · Săn cơ hội | Nhãn theo nhu cầu, ghi chú và việc cần làm tiếp | [Kỹ năng tìm nhu cầu](skills/consultative-sales-discovery/SKILL.md) và quyền ghi chú từng hội thoại |
| 2 · Chăm khách | Đề xuất hẹn một lần theo lời khách hoặc sau 1, 3 hay 7 ngày | [Kỹ năng chăm lại](skills/sales-next-step/SKILL.md), khách đồng ý mốc, chủ duyệt từng tin |
| 3 · Điều phối | Phiếu thiếu thông tin, gặp người thật, kiểm đơn sau xác nhận | [Phiếu và brief](commands/phieu-ho-tro.md) tại Hôm nay. Chủ duyệt từng lần nếu chuyển riêng tới admin |
| 4 · Quản lý | [Trang](commands/trang-ban-hang.md) có phễu, lịch hẹn, phiếu hoặc [báo cáo nhóm](commands/bao-cao-nhom.md) | Trang chỉ xem. Lịch lặp cần nhóm Zalo nội bộ đã kết nối và thẻ duyệt, cách nhau tối thiểu 15 phút |
| 5 · Sáng tạo | [Ảnh thật](commands/anh-san-pham.md), catalogue và ảnh AI minh họa theo yêu cầu | Ảnh dựng cần quyền và hạn mức riêng, có thể tốn credit. Không thay cho ảnh hàng thật |
| 6 · Tự học | [Rà câu hỏi khó](commands/ra-soat.md), đề xuất sửa kiến thức theo yêu cầu hoặc báo riêng hằng tuần | Chủ duyệt thay đổi. Lịch chỉ xem tóm tắt, không tự học giá hoặc đăng FAQ |
| 7 · Quản lý chi phí AI | Giới hạn lượt trả lời, ảnh theo ngày và chế độ thử việc | Giới hạn lượt không đảm bảo trần chi phí. Không tự đổi model hay bật bot |

**Phạm vi báo cáo** · Tin định kỳ chỉ tổng hợp thông tin được phép gửi. Báo ngay từng phiếu về Zalo, gom tin sau 3 hoặc 5 giây, trạng thái đang soạn và thả cảm xúc thật vẫn cần [tích hợp riêng](integration/README.md). Trình cài GitHub không chạy thư mục integration. Phiếu không tạo giao dịch, hàng đợi chưa xác nhận bên nhận đã nhận.

## Cài hoặc cập nhật

Trong VNBot, thêm từ GitHub bằng https://github.com/aikingcorp-spec/vnbot-ai-sales-crm-pro. Nếu đã có bản từ cùng nguồn, kiểm tra cập nhật trên plugin hiện có. Không cài chồng. Kiểm tra bản 3.0.0-rc.7, chín lệnh quản trị và sáu kỹ năng tư vấn. VNBot có thể liệt kê chung 15 mục. Chỉ chọn các kỹ năng trong thư mục skills cho kênh tiếp khách. Không chọn lệnh quản trị làm kỹ năng tiếp khách.

**Shop mới** · Nhắn “Cài cho chị”. Muốn thử trắng, nhắn “Chỉ diễn thử từ đầu, không dùng dữ liệu cũ”. Dùng Không gian riêng khi cần cách ly doanh nghiệp. Xác nhận bot và kênh trước khi thay đổi. Không dùng tài khoản khách thật để diễn thử.

**Shop đã cài** · Không cần huấn luyện lại. Chủ có thể nhắn “Chị đã thử đạt bước 5. Kiểm tra Chỉ dẫn và Mục đích của chính em. Nếu thiếu thì cho chị duyệt trước. Đủ hai ô mới cho chị xem bảy nhóm nâng cao. Chưa cài nhóm nào.” Đối chiếu từng quyền của kênh. Nâng cấp bộ kỹ năng có thể thay đổi hướng dẫn đang được kênh sử dụng. GitHub không tự cập nhật bot hay viết lại Trang.

**Thử riêng menu an toàn** · “Chỉ diễn thử RC7 trong chat bằng shop giả. Giả sử chị đã thử đạt bước 5 và xác nhận đủ cả Chỉ dẫn lẫn Mục đích giả. Cho chị chọn thêm việc. Không gọi công cụ hay chạm dữ liệu thật.” [Xem bài thử](tests/THU-RC7.md).

## Drive, ảnh và Trang

| Muốn làm gì? | Nhắn riêng cho bot chủ |
|---|---|
| Cài mới | “Cài cho chị” |
| Nâng cấp shop cũ | “Nâng cấp bộ bán hàng cho shop này, giữ dữ liệu cũ, cho chị xem trước.” |
| Chọn nơi lưu | “Kết nối Google Drive” hoặc “Dùng nhanh trên VNBot” |
| Gắn ảnh với mã hàng | “Thêm ảnh sản phẩm” rồi gửi tệp và mã |
| Chỉnh Trang | “Đổi bàn bán hàng theo màu website của chị” |

**Nhanh hoặc Drive** · Chủ chọn ở chặng đầu. Drive là kho tài liệu tùy chọn, không thay nguồn trả lời đã duyệt. Hướng dẫn chi tiết trong [kho-drive](commands/kho-drive.md).

**Trang** · Chọn Tổng quan, Bàn trực khách hoặc Tủ sản phẩm. Chọn màu theo logo, website hoặc bốn bảng màu có sẵn. Trong Cấu hình có thể thử từng kiểu trước khi nhờ bot lưu. Biểu đồ đếm hội thoại theo ngày đầu tiên, tách khỏi số việc. Chỉ so giá cùng đơn vị có số rõ ràng. Xem [mẫu Trang](page/ban-hang.jsx). Mẫu được nhúng trong lệnh [trang-ban-hang](commands/trang-ban-hang.md) để bot có thể đọc sau cài. Cập nhật plugin không tự viết lại Trang cũ.

**Ảnh** · Tệp đưa lên Trang và tệp gửi khách có hai quyền khác nhau. [Lệnh ảnh](commands/anh-san-pham.md) ghép mã hàng với tên ảnh thật, kiểm tra danh sách tệp và kỹ năng product-advisor theo kênh. Theo phiên bản thử, tối đa 20 tệp shop và 24 ảnh Trang. Gửi qua công cụ send_shop_file do VNBot cung cấp khi khách hỏi và kênh cho phép. Có thể cần chủ duyệt. Không cấp thêm quyền qua plugin. Chưa xác nhận cách hiển thị ảnh trực tiếp hay dưới dạng tệp trên từng kênh.

## Sau cài
“Lưu lâu dài trên Drive”, “Thêm ảnh sản phẩm”, “Cập nhật bảng giá”, “Làm bàn bán hàng”, “Rà soát tuần này”. Nếu lệnh phụ không được nạp, gọi đúng lệnh đã cài, giữ nguyên bước đang làm. Bản nguồn Drive không tự thay đổi câu trả lời. Quyền Drive chỉ dành cho công việc chủ yêu cầu. Shop giữ bản đã duyệt kể cả khi ngắt Drive. Rà hạn giá định kỳ.
Trang tra cứu mẫu ở page/ban-hang.jsx và trong lệnh trang-ban-hang. Cửa hàng gốc phụ trách khách, phê duyệt, trạng thái trả lời. Mẫu không có nút bật tắt giả. Kho ARTICLES để chuẩn bị dữ liệu, chưa có tìm kho riêng. Không chuyển dữ liệu từ trí nhớ khách thành kiến thức chung.
## Kiểm thử trên máy thử trước phát hành
Thử hai kênh riêng, lặp lại lệnh, mất quyền Drive, 51 dòng, bảng vượt phạm vi, tài liệu mâu thuẫn, giữ nguyên cấu hình cũ, trả lời có và không có giá, tệp chỉ gửi, dữ liệu riêng, Trang không có quyền. Kiểm tra trên 0.8.0 thật trước khi công bố hỗ trợ.

## Trang quản trị trong RC7
Chọn nhóm D hoặc nhắn “Tạo bàn bán hàng cho chị”. Trang dùng shop-customers và shop-actions chỉ đọc của chủ shop, thêm một bảng sản phẩm tùy chọn. Sáu mục cơ bản gồm Tổng quan, Khách hàng, Việc cần duyệt, Sản phẩm, Kiến thức và Cấu hình. Khi chủ chọn, có thêm tab Phiếu hỗ trợ, phễu theo nhãn và lọc hẹn chăm lại. Giờ tạo đề xuất khác với giờ hẹn. Các mục này được bật riêng. Số liệu có thể gồm nhiều kênh và chỉ phản ánh dòng được tải. Không tự gửi lại tin khi trạng thái chưa rõ. Cấu hình là hướng dẫn thao tác, không thay Cửa hàng gốc.
## Hồ sơ nhận việc
Ở bước cuối bot soạn hai ô Chỉ dẫn và Mục đích riêng theo shop, giữ nội dung đã có, xin duyệt và đọc lại. Mục đích hiển thị với đồng đội. Chỉ dẫn là hướng dẫn riêng cho bot chính. Quy tắc với khách vẫn nằm trong Cách chăm khách. Chúc mừng sau khi thử xong, rồi xác minh hồ sơ trước khi mời chủ chọn thêm tính năng. Không tự bật Zalo.
Bot đã cài trước chỉ cần cập nhật plugin rồi nhắn “Hoàn thiện Chỉ dẫn và Mục đích cho em, giữ nguyên lời dặn cũ và cho chị duyệt trước khi lưu”. Nếu chưa nhận lệnh, mở lệnh ho-so-tro-ly. Không cần cài lại shop. Khi công cụ bị giới hạn bot sẽ trả bản nháp để chủ tự ghép.
