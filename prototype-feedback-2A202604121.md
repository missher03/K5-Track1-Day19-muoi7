# Phiếu kiểm thử A/B/C · Nguyễn Văn Tuấn

Người điều phối: Nguyễn Văn Tuấn · 2A202604121. Đã ghi nhận phiên thử A/B/C.

Mã tester: 2A202603509  ·  Ngày giờ: 12-13h ngày 3/12/2026  ·  Thứ tự thử: C-A-B

Bối cảnh và vai trò thực tế của người đã phỏng vấn ngày 17: Là thành viên nhóm, khi họp chủ yếu nghe, góp ý và được phân công công việc bởi nhóm trưởng.

| Quan sát | A | B | C |
| --- | --- | --- | --- |
| Hành động đầu tiên |Đọc đoạn họp rồi nhập phần việc của mình vào bảng. | Mở thẻ cá nhân, đọc phạm vi và hạn. |Đọc đề xuất đầu tiên rồi bấm xem nguồn. |
| Điểm dừng trên 3 giây | Dừng khoảng 8 giây khi ghi phần giao diện vì chưa biết chia việc thế nào.| Dừng khoảng 5 giây tại cảnh báo phạm vi giao diện. | Dừng khoảng 6 giây sau khi bấm duyệt mục giao diện và thấy hệ thống yêu cầu xử lý điểm chưa rõ.|
| Mở hoặc bỏ qua nguồn | Bỏ qua việc duyệt lại | Mở nguồn của phần giao diện; bỏ qua nguồn của hạn nộp.| Mở nguồn của việc tối ưu luồng AI và mục giao diện.|
| Hiểu sai tác dụng | Tưởng lưu dòng việc đồng nghĩa cả nhóm đã xác nhận. | Ban đầu tưởng thẻ AI tạo sẵn là phân công cuối cùng. | Tưởng nút “Duyệt” sẽ tự giải quyết điểm chưa rõ.|
| Số lần cần trợ giúp và câu hỏi | 1 lần "Các thẻ này đã lưu chưa" | 0 lần | 1 lần — “Chưa biết phần giao diện thì có tiếp tục được không?”|
| Cách sửa hoặc phục hồi |Sửa dòng giao diện thành “Chờ chốt phạm vi với An”. |Sửa phần phụ thuộc; ghi rõ phạm vi giao diện cần hỏi lại. |Chọn “Giữ để xác nhận” cho giao diện, duyệt phần đã rõ; thử hoàn tác một lần. |
| Kết quả cuối được ghi nhận | Đã sửa phần giao diện thành mục chờ chốt với An. Chưa ghi nhận trạng thái xác nhận cuối của toàn bộ bảng. | Đã sửa phụ thuộc và ghi rõ phần giao diện cần hỏi lại. Chưa ghi nhận trạng thái xác nhận cuối của thẻ. | Đã giữ mục giao diện để xác nhận, duyệt phần đã rõ và thử hoàn tác. Chưa ghi nhận trạng thái xác nhận cuối của toàn bộ phân công. |

**Phương án được chọn và đánh đổi người thử chấp nhận:** Người thử chọn C vì muốn ứng dụng tự động hỗ trợ nhiều hơn và giảm phần phải nhập thủ công. Họ chấp nhận thêm một bước xác nhận của nhóm trưởng để làm rõ phân công, đồng thời mong giao diện thể hiện thao tác và trạng thái công việc rõ hơn.

**Hành vi quan sát được:** Người thử thường bỏ qua các phần yêu cầu tự viết thêm nội dung. Ở C, họ đã mở nguồn của việc tối ưu luồng AI và phần giao diện, sau đó giữ mục giao diện để xác nhận, duyệt phần đã rõ và thử hoàn tác một lần.

**Lời người thử (nguyên văn):** "Tôi lười không muốn tự viết thêm các thẻ có thể chuyển sang cho trưởng nhóm viết không ?"

**Diễn giải của người điều phối:** Người thử ưu tiên giảm công nhập tay và muốn nhóm trưởng tham gia làm rõ phân công. Việc họ tưởng nút “Duyệt” tự giải quyết điểm chưa rõ gợi ý rằng giao diện cần thể hiện rõ ai sẽ xử lý tiếp và mục nào còn chờ thống nhất. Khả năng chuyển mục chưa rõ cho nhóm trưởng xem xét là hướng cần thử thêm.

**Điều cần thay đổi hoặc kiểm tra tiếp:** Đề xuất từ phiên Tuấn là làm rõ đường chuyển mục chưa thống nhất cho nhóm trưởng xác nhận, kèm trạng thái chờ để người nhận tiếp tục phần đã rõ. Cần đối chiếu với hai phiên còn lại trước khi nhóm chốt một Next Change chung. Chưa biết cơ chế này có giảm công nhập tay và giúp phân chia trách nhiệm rõ hơn trong cuộc họp thực tế hay không.
