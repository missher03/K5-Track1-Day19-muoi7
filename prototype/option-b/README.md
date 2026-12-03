# Prototype Option B · Personal Action Card

Người dựng bản đầu là Đào Hồng Thắng · 2A202604076. Theo yêu cầu người dùng, Codex đồng bộ dữ liệu và trigger với bản ba option nhóm đã chốt.

Mở [index.html](index.html) từ repo đầy đủ. Tệp này cần [dữ liệu mẫu chung](../../prototype-data.js), giống Option C.

## Luồng thử

1. Tham gia cuộc họp, nghe hoặc đọc bốn lượt lời. Có thể rời sớm.
2. Khi họp kết thúc, AI tạo sẵn nháp thẻ việc cá nhân. Người nhận tự mở phần việc của mình.
3. Đối chiếu nguồn, sửa phạm vi, hạn và phụ thuộc. Giữ mục giao diện chưa chốt bằng câu hỏi gửi người liên quan hoặc ghi lý do chờ xác nhận.
4. Người nhận xác nhận thẻ. Có thể sửa, từ chối, hoàn tác bản sửa hoặc tự ghi từ đầu.

Tình huống dùng chung là nhóm bốn người nộp Gate 3 sau ba ngày. Người thử nhận luồng AI, tốc độ chatbot và giao diện. Luồng AI cần hoàn thành trước khi An kiểm thử; phần giao diện giữa người thử và An còn chưa chốt.

## Người điều phối

Ctrl+Shift+O mở bảng điều phối để đặt lại phiên, giả lập lỗi và trả lời theo vai nhóm trưởng hoặc đồng đội. Ghi mọi trợ giúp đã dùng vào phiếu kiểm thử. Lời trả lời mẫu giữ mục giao diện ở trạng thái cần xác nhận.

Trạng thái B lưu trong localStorage của trình duyệt; dùng Đặt lại phiên trước tester tiếp theo. Dữ liệu lời họp là giả lập, phản hồi chỉ có tác dụng trong prototype. Bản online trước đây cần được triển khai lại từ mã nguồn đã đồng bộ.
