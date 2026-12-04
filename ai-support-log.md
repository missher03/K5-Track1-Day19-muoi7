# Nhật ký hỗ trợ AI · Ngày 19

| Người sử dụng | Công cụ | Việc thực hiện | Phần nhóm tự kiểm tra hoặc sửa |
| --- | --- | --- | --- |
| Nguyễn Văn Tuấn · 2A202604121 | Codex | Đọc tài liệu ngày 17, dựng khung repo và hỗ trợ soạn Chặng 1–3. | Tuấn phát hiện bộ option ban đầu lệch với bản nhóm đã chốt và yêu cầu Codex đối chiếu `options.md`, sửa lại giả thuyết, cơ chế, dữ liệu mẫu và quyền xác nhận của A/B/C. |
| Nguyễn Văn Tuấn · 2A202604121 | Codex | Hỗ trợ viết mã prototype Option C, các thao tác duyệt, sửa, từ chối, giữ chờ và hoàn tác; soạn kịch bản Chặng 5, ghi chú điều phối và cập nhật Git. | Tuấn yêu cầu đưa B/C về cùng tình huống Gate 3 đã thống nhất, sửa trực tiếp dữ liệu trong prototype, bỏ tệp trung gian và chuyển C vào thư mục prototype. Codex thực hiện chỉnh mã và kiểm tra cú pháp, nguồn trích dẫn cùng logic tương tác. |
| Nguyễn Văn Tuấn · 2A202604121 | Codex | Biên tập câu chữ phiếu feedback do Tuấn điền nhật ký AI. | Tuấn cung cấp ghi chép phiên thử và ý nhận xét. Bản biên tập giữ số liệu và lời trích nguyên văn, làm rõ lựa chọn C, nhu cầu giảm nhập tay và mong muốn nhóm trưởng xác nhận phần chưa rõ. |
| Nguyễn Văn Quốc · 2A202603864 | Antigravity | Dựng ba trạng thái cho Prototype Option A (`prototype/option-a/index.html`) và ghi chú điều phối Option A, đồng bộ bốn lượt lời họp và tình huống Gate 3 với Option B và Option C; soạn kịch bản Chặng 5 (`test-script-2A202603864.md`) và hỗ trợ cấu trúc lại 4 tầng tư duy cho phiếu kiểm thử Chặng 6. | Kiểm tra đảm bảo Option A tuân thủ cơ chế không dùng AI (`Don't Act`), bổ sung giữ trạng thái “Cần nhóm xác nhận” khi phạm vi giao diện chồng lấn với An, thêm hoàn tác thao tác và hoàn tác xác nhận; tự điều phối phiên test thật với tester `2A202603446`, giữ nguyên văn lời phản chứng về NotebookLM và sửa lại lỗi ghi nhầm mã người điều phối trước khi nộp. |

B/C đã dùng chung dữ liệu mẫu theo tình huống Gate 3 trong bản options.md nhóm chốt. Phần mô phỏng chạy cục bộ trong trình duyệt; chưa có link triển khai công khai.


Theo yêu cầu người dùng, Codex đồng bộ dữ liệu và thời điểm tạo thẻ B theo options.md nhóm đã chốt; B/C có cùng dữ liệu mẫu được viết trực tiếp trong từng prototype. Kịch bản Chặng 5 và link B được cập nhật theo bản nguồn hiện tại. Các bản online cần được triển khai lại để nhận thay đổi.
