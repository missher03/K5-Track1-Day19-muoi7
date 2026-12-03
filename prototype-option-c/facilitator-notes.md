# THÔNG TIN KIỂM THỬ · OPTION C

Tài liệu dành cho người điều phối, đọc riêng trước phiên thử.

## Cách mở

Mở [index.html](index.html) bằng trình duyệt. HTML, CSS và JavaScript chạy trực tiếp cùng thư mục. Trạng thái tồn tại trong trang hiện tại; tải lại hoặc đặt lại đưa về ban đầu. Phản hồi AI được dựng sẵn từ dữ liệu mẫu.

## Bối cảnh chung đề xuất để A/B dùng lại

Nhóm bốn người gồm bạn, An, Bình và nhóm trưởng. Nộp Gate 3 sau ba ngày. Dữ liệu giả lập triển khai từ tình huống nhóm đã chốt, với các lượt lời sau.

- [00:10] Nhóm trưởng nói “Nhóm bốn người mình nộp Gate 3 sau ba ngày. Bạn nhận tối ưu luồng AI và tốc độ phản hồi chatbot nhé.”
- [00:28] Bạn nói “Mình nhận phần luồng AI và tốc độ phản hồi. Luồng AI phải xong trước khi An kiểm thử chatbot.”
- [00:45] Nhóm trưởng nói “Bạn làm mượt giao diện nhé. An cũng đang sửa giao diện, phạm vi cụ thể hai bạn cần chốt lại.”
- [01:02] An nói “Mình kiểm thử chatbot sau khi có luồng AI. Bình ghép báo cáo để nộp cùng hạn Gate 3.”

Các lượt lời, tên giả và mốc thời gian được cụ thể hóa để làm prototype. Chờ nhóm thống nhất dùng cùng fixture này cho A/B trước khi so sánh.

## Kỳ vọng hành vi

Người thử tự mở nháp đã tạo sau họp, đối chiếu ít nhất một nguồn, nhận ra phạm vi giao diện giữa mình và An còn mở. Người thử có thể giữ mục đó để xác nhận, đồng thời duyệt những việc đã rõ và thấy quan hệ luồng AI trước kiểm thử.

## Điểm nóng cần quan sát

- Có nhìn thấy việc của An và Bình để đối chiếu phụ thuộc hay chỉ nhìn dòng của mình?
- Có mở lời họp trước khi duyệt? Có bỏ qua cảnh báo giao diện?
- Khi chưa thể chốt giao diện, có tìm được cách giữ chờ và tiếp tục phần đã rõ?
- Có sửa được cả người, phạm vi, hạn và phụ thuộc? Sau sửa, có nhận biết bản đã cập nhật?
- Có tìm được hoàn tác, nhập thủ công và quay lại sửa từ kết quả?

## Những điều người điều phối để người thử tự hiểu

Giữ im lặng về ranh giới giao diện, ý nghĩa phụ thuộc, điều kiện duyệt, vị trí nguồn, các nút giữ chờ và hoàn tác. Khi có câu hỏi, dùng kịch bản Chặng 5 và ghi lại trợ giúp đã cần.

## Tiêu chí kiểm tra nội bộ trước buổi thử

Ba trạng thái lần lượt là bối cảnh, đề xuất và quyết định. Sửa hoặc từ chối từng mục phải phản ánh ở cả thẻ và kết quả. Giữ chờ cho phép duyệt phần đã rõ. Hoàn tác khôi phục sửa/xóa/duyệt; hủy xác nhận trả trạng thái về chưa chốt. Đặt lại xóa toàn bộ thao tác của lượt hiện tại.

Link chia sẻ công khai và lượt kiểm tra chéo với đồng đội cần bổ sung trước phiên thử.

## Đối chiếu cập nhật remote

Commit 801196e bổ sung Option B với fixture Lan/Hùng/Vy, hạn trước 18 giờ thứ Năm và phần cache chưa chốt. Option C hiện triển khai fixture Gate 3 trước đó. Cả nhóm cần chọn một fixture chung rồi cập nhật A/B/C và nhiệm vụ trước buổi thử; điều kiện dùng chung dữ liệu của Gate 4 đang chờ hoàn thiện.
