# Lab ngày 19 · Nhóm muoi7

## 1. Case của nhóm

**Case 6 — Meeting notes: Biên bản và chia việc tự động.** Điểm thiết kế là khoảnh khắc thành viên quay lại làm việc sau họp và cần biết phần nào thuộc về mình. [Thành viên nhóm](TEAM.md) · [Nguồn ngày 17](https://github.com/missher03/K5-Track1-Day17-muoi7)

## 2. Hypothesis Problem

Khi kết thúc một buổi họp online nhiều thảo luận và quay lại làm việc, thành viên nhận việc gặp khó khăn trong việc xác nhận đúng phạm vi và deadline của đầu việc mình phụ trách, bởi thông tin phân công đã tồn tại nhưng chưa được ghi nhận lại hoặc tham chiếu đúng lúc, dẫn đến làm trùng/lệch phần việc, làm lại, chậm tiến độ và ảnh hưởng đến đồng đội.

Ẩn số cho buổi thử là cơ chế nào giúp người nhận phát hiện việc trùng hoặc lệch phạm vi trước khi bắt đầu, và họ dùng căn cứ nào để xác nhận hạn cùng phần việc phụ thuộc. [Bằng chứng và giả thuyết ở Chặng 1](three-option-design-sheet.md#chang-1)

## 3. Three Solution Options

Cùng một tình huống cho cả ba phương án: nhóm bốn người chuẩn bị nộp Gate 3 sau ba ngày. Người nhận cần xác định phạm vi tối ưu luồng AI, tốc độ phản hồi chatbot và giao diện, cùng điểm phụ thuộc giữa luồng AI và bước kiểm thử chatbot.

| Option | Khi nào bắt đầu? | Ai quyết định? |
| --- | --- | --- |
| A · Bảng xác nhận chung | Trong hoặc ngay sau họp, thành viên tự ghi dòng việc vào bảng chung. | Cả nhóm đọc lại và xác nhận người phụ trách, phạm vi, hạn và phụ thuộc. AI không can thiệp. |
| B · Personal Action Card | AI tạo sẵn thẻ nháp cá nhân sau họp. Người nhận chủ động mở thẻ. | Người nhận đối chiếu nguồn, sửa từng trường rồi xác nhận hoặc từ chối thẻ. |
| C · AI đề xuất phân công | Khi họp kết thúc, AI chủ động quét nội dung và đề xuất phân công, đánh dấu chỗ có thể trùng hoặc lệch. | Người dùng duyệt, sửa hoặc từ chối từng đề xuất trước khi áp dụng; có thể nhập thủ công. |

[Hợp đồng so sánh và bảng quyết định thiết kế](three-option-design-sheet.md) · [Nơi cập nhật link trải nghiệm ở Chặng 4](prototype-link.md)

## 4. Đóng góp của từng thành viên

Mỗi người tự ghi option phụ trách, quyết định Human–AI mình tham gia và việc hỗ trợ đồng đội sau khi thực hiện.

- **Nguyễn Văn Quốc · 2A202603864** — Phụ trách dựng [Prototype Option A · Bảng xác nhận chung](prototype/option-a/index.html) kèm [ghi chú điều phối](prototype/option-a/facilitator-notes.md) theo cơ chế User-led / không dùng AI (người nhận tự ghi nhận dòng việc, đối chiếu bốn lượt lời họp và dòng của đồng đội, xác nhận read-back, giữ điểm chồng lấn giao diện ở trạng thái “Cần nhóm xác nhận”, hỗ trợ sửa và hoàn tác); tham gia thống nhất Human–AI Decision Table cho Option A; soạn [kịch bản Chặng 5](test-script-2A202603864.md) và hoàn thành phiên kiểm thử A/B/C với tester `2A202603446` tại [phiếu kiểm thử cá nhân](prototype-feedback-2A202603864.md).
- **Đào Hồng Thắng · 2A202604076** — Phụ trách dựng [Prototype Option B · Personal Action Card](prototype/option-b/index.html) theo cơ chế AI soạn nháp, người nhận quyết định: thẻ nháp chỉ mình thấy, nguồn ẩn tới khi bấm **Nguồn** rồi in đậm câu liên quan trong bản ghi, nút xác nhận khoá tới khi xử lý điểm chưa chắc (Hỏi lại, Tự điền, Bỏ qua có lý do). Đồng bộ A/B/C vào khung "Sổ họp" chung (cùng cuộc họp có audio, nút Nguồn, bảng điều phối Wizard of Oz) dựng từ `prototype/src`, đưa cơ chế Option A của Quốc vào khung chung và thêm [bản gộp có màn hình chọn option](prototype/index.html). Soạn [kịch bản Chặng 5](test-script-2A202604076.md) cho phiên thử theo thứ tự A → B → C.
- **Nguyễn Văn Tuấn · 2A202604121** — Phụ trách Option C · AI đề xuất phân công, sử dụng Codex hỗ trợ triển khai prototype và kịch bản kiểm thử. Rà soát phần Role & Agency, Evidence và Control & Recovery của Option C theo bản nhóm đã chốt: AI chủ động tạo đề xuất sau họp, người dùng giữ quyền duyệt, sửa, từ chối hoặc giữ mục chưa rõ để xác nhận; có nguồn đối chiếu và hoàn tác. Yêu cầu sửa bản AI đề xuất lệch với ba option đã thống nhất, đồng bộ dữ liệu mẫu và thời điểm tạo thẻ của B/C, đồng thời sắp xếp Option C vào thư mục prototype để nhóm dễ sử dụng. Điều phối phiên thử đủ A/B/C với người đã phỏng vấn ngày 17 và tự điền phiếu ghi nhận hành vi, lựa chọn cùng sự đánh đổi của người thử. Đoạn đóng góp được Codex hỗ trợ diễn đạt từ công việc đã thực hiện và ghi chép của Tuấn.

## 5. Dữ liệu kiểm thử và bài học

Cả ba thành viên đã hoàn thành ba phiên thử độc lập với đúng ba người tham gia từ ngày 17 (`2A202603446`, `2A202603385`, `2A202603509`) và tổng hợp đối chiếu hành vi tại [Bảng tổng hợp nhóm](group-feedback-synthesis.md):
- **Quy luật lặp lại (3/3 phiên):** Đều ngại công tự nhập tay ở Option A (`0/3` chọn A); đều từng hiểu nhầm bản nháp/đề xuất của AI (hoặc nút Lưu) là phân công đã chốt gửi nhóm; và chỉ chủ động mở nguồn ở mục có cảnh báo nổi bật, còn lại dễ chấp nhận luôn hạn do AI suy ra mà không kiểm tra căn cứ.
- **Một Next Change chốt chung:** Giữ khung thẻ cá nhân gọn của **Option B** (kèm khung thu gọn hiển thị việc đồng đội có liên quan) và ghép cơ chế cảnh báo trùng lặp/chưa rõ người nhận của **Option C** — cho xác nhận nhanh 1 chạm các mục đã rõ, chỉ bắt duyệt kỹ mục có cảnh báo, đồng thời phân tách tường minh nhãn trạng thái (`Bản nháp AI` · `Chờ xác nhận` · `Đã chốt chung`).
- **Still Unproven:** Trong cuộc họp thật 30–60 phút nhiều người, luồng lai này có đủ nhanh và vượt trội hơn thói quen dùng **NotebookLM** (phản chứng từ phiên Quốc) và có khiến người dùng tự kiểm tra lại các mốc hạn AI suy ra hay không.

- [Phiếu của Nguyễn Văn Quốc](prototype-feedback-2A202603864.md)
- [Phiếu của Đào Hồng Thắng](prototype-feedback-2A202604076.md)
- [Phiếu của Nguyễn Văn Tuấn](prototype-feedback-2A202604121.md)
- [Bảng tổng hợp nhóm](group-feedback-synthesis.md)

## 6. AI Support Log

Codex hỗ trợ đối chiếu tài liệu ngày 17, dựng khung repo, đồng bộ thiết kế ba phương án và dữ liệu mẫu theo bản nhóm đã chốt. [Nhật ký sử dụng AI](ai-support-log.md)

## Tiến độ Chặng 4–5 · Phần Option A

[Prototype Option A](prototype/option-a/index.html) dùng chung khung giao diện, cuộc họp và bản ghi có audio với B/C. Cơ chế sau họp theo thiết kế của Quốc: không dùng AI (`Don't Act`), người dùng tự ghi dòng việc lên bảng chung (phạm vi, người phụ trách, hạn, phụ thuộc), tự đính kèm câu trong bản ghi làm căn cứ, đánh dấu "Cần nhóm xác nhận" cho mục giao diện chưa chốt, đối chiếu dòng của An và Bình, xem trước rồi xác nhận read-back. Có sửa, hoàn tác thao tác và hoàn tác xác nhận. Xem thêm [Ghi chú người điều phối Option A](prototype/option-a/facilitator-notes.md).

## Tiến độ Chặng 4–5 · Phần Option C

[Prototype Option C](prototype/option-c/index.html) có ba trạng thái, nguồn theo đề xuất, cảnh báo giao diện chưa chốt, duyệt từng mục, sửa, giữ chờ, từ chối, nhập thủ công và hoàn tác. [Ghi chú người điều phối](prototype/option-c/facilitator-notes.md) chứa dữ liệu giả lập cụ thể và điểm quan sát để nhóm đồng bộ A/B.

[Kịch bản Chặng 5 của Tuấn](test-script-2A202604121.md) chuẩn bị một phiên đủ A/B/C với người đã phỏng vấn ngày 17. Người điều phối là Nguyễn Văn Tuấn · 2A202604121.

Đã có prototype A/B/C và phiếu kiểm thử của Tuấn. Link công khai và kết quả kiểm tra chéo cần được nhóm cập nhật trước khi hoàn tất đánh giá Gate 4.


A, B và C dùng chung khung giao diện "Sổ họp" và cùng một cuộc họp khoảng 2,5 phút (giữ nguyên văn bốn lượt lời đã chốt), tạo từ [prototype/src](prototype/README.md). Giữ tình huống Gate 3 sau ba ngày và mục giao diện còn cần nhóm xác nhận. B tạo thẻ cá nhân ngay sau họp; C tạo đề xuất toàn nhóm.
