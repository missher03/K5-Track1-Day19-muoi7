# THÔNG TIN KIỂM THỬ · OPTION C

Tài liệu dành cho người điều phối, đọc riêng trước phiên thử.

## Cách mở

Mở [index.html](index.html) bằng trình duyệt. A/B/C dùng chung khung giao diện và dữ liệu, xem [prototype/README.md](../README.md). Trạng thái lưu trong trình duyệt; dùng Đặt lại phiên trong bảng điều phối (Ctrl+Shift+O) trước người thử tiếp theo. Phản hồi AI được dựng sẵn từ dữ liệu mẫu.

## Bối cảnh chung cho A/B/C

Nhóm bốn người gồm bạn, An, Bình và Lan (nhóm trưởng). Nộp Gate 3 sau ba ngày. Dữ liệu giả lập triển khai từ tình huống nhóm đã chốt, với các lượt lời sau.

Cuộc họp dài khoảng 2,5 phút, giữ nguyên văn bốn lượt lời nhóm đã chốt và thêm các câu bối cảnh xung quanh. Dữ liệu nằm ở prototype/src/app.js, dùng chung cho A/B/C.

Các lượt lời, tên giả và mốc thời gian được cụ thể hóa để làm prototype.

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

Luồng: tham gia họp, AI chủ động báo có đề xuất khi họp kết thúc, duyệt từng đề xuất, áp dụng. Sửa hoặc từ chối từng mục phải phản ánh ở cả thẻ và kết quả. Giữ chờ cho phép duyệt phần đã rõ. Hoàn tác khôi phục sửa/xóa/duyệt; hủy xác nhận trả trạng thái về chưa chốt. Đặt lại xóa toàn bộ thao tác của lượt hiện tại.

Link chia sẻ công khai và lượt kiểm tra chéo với đồng đội cần bổ sung trước phiên thử.

A/B/C dùng cùng cuộc họp, cùng mốc thời gian và cùng bản ghi có audio.
