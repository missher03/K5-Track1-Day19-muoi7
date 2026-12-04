# Nhật ký hỗ trợ AI · Ngày 19

| Người sử dụng | Công cụ | Việc thực hiện | Phần nhóm tự kiểm tra hoặc sửa |
| --- | --- | --- | --- |
| Người yêu cầu dựng repo (chờ tự ghi họ tên và mã học viên) | Codex | Đọc README, TEAM và ghi chép ngày 17; dựng khung nộp bài; soạn giả thuyết thu hẹp, Comparison Contract và Human–AI Decision Table; tạo đoạn họp giả lập. | Nhóm chỉ ra bản nháp đầu dùng sai bộ option và yêu cầu dùng bản đã chốt. Codex đã sửa giả thuyết, dữ liệu mẫu, thời điểm kích hoạt và quyền xác nhận của A/B/C theo `options.md`. |

Mỗi thành viên bổ sung lần dùng AI của mình, phần đã dùng và chỉnh sửa cụ thể. Phần đóng góp cá nhân và bài học sau kiểm thử do từng người tự viết.

| Nguyễn Văn Tuấn · 2A202604121 (suy ra từ ngữ cảnh, chờ xác nhận) | Codex | Tái sử dụng CSS và tham khảo prototype C cũ; dựng ba trạng thái Option C, sửa luồng duyệt và phục hồi; cụ thể hóa lời họp giả lập, soạn kịch bản Chặng 5 và ghi chú điều phối. | Chờ thành viên kiểm tra chéo, đồng bộ fixture A/B và ghi các chỉnh sửa thực tế. |
| Nguyễn Văn Quốc · 2A202603864 | Antigravity | Dựng ba trạng thái cho Prototype Option A (`prototype/option-a/index.html`) và ghi chú điều phối Option A, đồng bộ bốn lượt lời họp và tình huống Gate 3 với Option B và Option C; soạn kịch bản Chặng 5 (`test-script-2A202603864.md`) và hỗ trợ cấu trúc lại 4 tầng tư duy cho phiếu kiểm thử Chặng 6. | Kiểm tra đảm bảo Option A tuân thủ cơ chế không dùng AI (`Don't Act`), bổ sung giữ trạng thái “Cần nhóm xác nhận” khi phạm vi giao diện chồng lấn với An, thêm hoàn tác thao tác và hoàn tác xác nhận; tự điều phối phiên test thật với tester `2A202603446`, giữ nguyên văn lời phản chứng về NotebookLM và sửa lại lỗi ghi nhầm mã người điều phối trước khi nộp. |

B/C đã dùng chung dữ liệu mẫu theo tình huống Gate 3 trong bản options.md nhóm chốt. Phần mô phỏng chạy cục bộ trong trình duyệt; chưa có link triển khai công khai.


Theo yêu cầu người dùng, Codex đồng bộ dữ liệu và thời điểm tạo thẻ B theo options.md nhóm đã chốt; B/C có cùng dữ liệu mẫu được viết trực tiếp trong từng prototype. Kịch bản Chặng 5 và link B được cập nhật theo bản nguồn hiện tại. Các bản online cần được triển khai lại để nhận thay đổi.
