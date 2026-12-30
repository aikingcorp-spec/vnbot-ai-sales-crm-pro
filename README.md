# AI Sales CRM Pro · 3.0.0 RC6
🌱 Chào sếp, em đến nhận việc đây ạ! Sếp cứ kể chuyện bán hàng, phần ghi chép để em lo nha.

**Bắt đầu** · Khi chủ nói “cài đi”, “bắt đầu” hoặc “training từ đầu”, dùng [hướng dẫn nhận việc](commands/cai-ban-hang.md) từ lời chào. Chưa rõ thì hỏi shop mới, tiếp quản hay phụ việc trước khi đọc dữ liệu. Nếu chủ đã chọn từ đầu, giới thiệu ngay bốn sở trường. Không tự chọn cửa hàng đang có.

**Thử an toàn** · Nhắn “Bắt đầu từ đầu, chỉ diễn thử trong chat, không dùng dữ liệu cũ”. Với nhiều doanh nghiệp, dùng Không gian riêng để tách dữ liệu. Hướng dẫn trò chuyện không thay thế quyền truy cập của nền tảng.

Bản thử theo đặc tả VNBot 0.8.0 do nhóm phát triển cung cấp. Không nâng cấp tự động bot cũ. Không kèm máy chủ, Docker hoặc bộ đăng nhập Zalo.
## Sau chặng 5 · RC6

1. Khi chủ shop đã thử và xác nhận đạt, trợ lý chúc mừng và trình hồ sơ.
2. Chủ duyệt Chỉ dẫn và Mục đích. Bot chính lưu từng ô rồi đọc lại. Đang chờ thì dừng, giữ nguyên quyền và dữ liệu cũ.
3. Khi xác minh đủ hai ô, mời chủ chọn thêm hoặc để sau. Không bật mặc định. Bot cũ có thể nhắn “Tiếp tục sau bước 5, hoàn thiện hồ sơ rồi giới thiệu nâng cao”. Không cần cài lại shop.

| Lựa chọn | Phạm vi khả dụng |
|---|---|
| [Phiếu và tóm tắt](commands/nang-cao.md) | Kỹ năng pricing-gate-and-handoff đọc lựa chọn theo kênh. Dùng ask_shop khi VNBot cấp công cụ. Xem trong Cửa hàng → Hôm nay. Có thể thêm tab chỉ đọc vào Trang |
| [Xem và chuyển brief](commands/phieu-ho-tro.md) | Chủ xem bản nháp và yêu cầu chuyển một phiếu tới đích nội bộ đã xác minh. Cần quyền message_customer. Không tự chuyển từ cuộc chat của khách |
| Báo Zalo tự động, gom 3 hoặc 5 giây, cảm xúc | Cần bên vận hành nối [mô-đun bổ sung](integration/README.md) vào luồng thật. Cài từ GitHub không chạy các tệp này. Không có công tắc thật thì chỉ ghi nhận đề xuất |

Chưa kiểm chứng trên tài khoản thật. Mã nguồn đã đối chiếu là bản thử VNBot 0.8.0. Cấu hình phiếu không tạo đơn, không tự xoá phiếu cũ và không tự tiếp quản hội thoại. Trạng thái chờ hoặc thẻ được duyệt không xác nhận Zalo đã nhận. Khi cập nhật plugin cũ, kiểm tra đúng phiên bản lệnh và kỹ năng trước khi áp dụng.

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

## Dùng thử
Trong VNBot chọn thêm plugin từ GitHub và xem trước https://github.com/aikingcorp-spec/vnbot-ai-sales-crm-pro. Kiểm tra đúng phiên bản trước khi cài hoặc cập nhật. Kiểm tra thấy tám lệnh và sáu kỹ năng. Không giả định thả ZIP sẽ cài. Nếu chỉ thử lời dẫn, đưa nội dung commands/cai-ban-hang.md cho bot chủ và yêu cầu mô phỏng, chưa ghi. Chưa cài kỹ năng thì khách chưa dùng được.
Nhắn “Cài cho chị”. Chọn nơi làm việc và nhóm nhiệm vụ, chọn Nhanh hoặc Drive, duyệt hồ sơ, thử câu trả lời, duyệt thay đổi, kiểm tra kết quả. Không cài chồng bản cũ trên shop đang chạy trước khi thử riêng. Dùng shop thử chưa bật trả lời. Kỹ năng cũ trùng tên cần so trước khi thay. Không có thao tác gửi tự động trong gói.
## Sau cài
“Lưu lâu dài trên Drive”, “Thêm ảnh sản phẩm”, “Cập nhật bảng giá”, “Làm bàn bán hàng”, “Rà soát tuần này”. Nếu lệnh phụ không được nạp, gọi đúng lệnh đã cài, giữ nguyên bước đang làm. Bản nguồn Drive không tự thay đổi câu trả lời. Quyền Drive chỉ dành cho công việc chủ yêu cầu. Shop giữ bản đã duyệt kể cả khi ngắt Drive. Rà hạn giá định kỳ.
Trang tra cứu mẫu ở page/ban-hang.jsx và trong lệnh trang-ban-hang. Cửa hàng gốc phụ trách khách, phê duyệt, trạng thái trả lời. Mẫu không có nút bật tắt giả. Kho ARTICLES để chuẩn bị dữ liệu, chưa có tìm kho riêng. Không chuyển dữ liệu từ trí nhớ khách thành kiến thức chung.
## Kiểm thử trên máy thử trước phát hành
Thử hai kênh riêng, lặp lại lệnh, mất quyền Drive, 51 dòng, bảng vượt phạm vi, tài liệu mâu thuẫn, giữ nguyên cấu hình cũ, trả lời có và không có giá, tệp chỉ gửi, dữ liệu riêng, Trang không có quyền. Kiểm tra trên 0.8.0 thật trước khi công bố hỗ trợ.

## Trang quản trị trong RC6
Chọn nhóm D hoặc nhắn “Tạo bàn bán hàng cho chị”. Trang dùng shop-customers và shop-actions chỉ đọc của chủ shop, thêm một bảng sản phẩm tùy chọn. Sáu mục cơ bản gồm Tổng quan, Khách hàng, Việc cần duyệt, Sản phẩm, Kiến thức và Cấu hình. Khi chủ chọn, có thêm tab Phiếu hỗ trợ. Số liệu có thể gồm nhiều kênh và chỉ phản ánh dòng được tải. Không tự gửi lại tin khi trạng thái chưa rõ. Cấu hình là hướng dẫn thao tác, không thay Cửa hàng gốc.
## Thử trên AN CHI
Giữ nguyên thiết lập cũ. Nhắn “Chỉ mô phỏng cài đặt, chưa lưu, không trả lời khách và không đổi trạng thái. So kỹ năng và nguồn hiện tại với đề xuất.” Kiểm tra Hàng và giá, tệp ảnh và các quyền từng tài khoản trước khi duyệt. Không nhận định bot đã tắt chỉ vì có lời nhắc, hãy xem công tắc thật.
## Tương tác Zalo
Thư mục integration là mã bổ sung dành cho bên vận hành, không được trình cài plugin thực thi. Chưa bật trên AN CHI. Không nhập khóa, không mở phiên khác. Xem integration/README.md để biết phần còn thiếu và cách thử giả lập.

## Hồ sơ nhận việc
Ở bước cuối bot soạn hai ô Chỉ dẫn và Mục đích riêng theo shop, giữ nội dung đã có, xin duyệt và đọc lại. Mục đích hiển thị với đồng đội. Chỉ dẫn là hướng dẫn riêng cho bot chính. Quy tắc với khách vẫn nằm trong Cách chăm khách. Chúc mừng sau khi thử xong, rồi xác minh hồ sơ trước khi mời chủ chọn thêm tính năng. Không tự bật Zalo.
Bot đã cài trước chỉ cần cập nhật plugin rồi nhắn “Hoàn thiện Chỉ dẫn và Mục đích cho em, giữ nguyên lời dặn cũ và cho chị duyệt trước khi lưu”. Nếu chưa nhận lệnh, mở lệnh ho-so-tro-ly. Không cần cài lại shop. Khi công cụ bị giới hạn bot sẽ trả bản nháp để chủ tự ghép.
