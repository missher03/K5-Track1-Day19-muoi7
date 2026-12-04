# Phiếu kiểm thử A/B/C · Nguyễn Văn Quốc

Người điều phối: **Nguyễn Văn Quốc · 2A202603864** (Chặng 6 · Đã hoàn thành phiên kiểm thử).

Mã tester: **2A202603446** · Ngày giờ: **20:00 ngày 03/12/2026** · Thứ tự thử: **A → B → C**

Bối cảnh và vai trò thực tế của người đã phỏng vấn ngày 17: **Thành viên nhận việc trong các buổi họp nhóm online** (đúng nhóm mục tiêu).

| Quan sát | A | B | C |
| --- | --- | --- | --- |
| Hành động đầu tiên | Lúng túng ở mẫu thử đầu tiên, chưa hình dung rõ cách bắt đầu tạo/xác nhận việc trên bảng chung. | Xem danh sách thẻ việc cá nhân đã được liệt kê sẵn, chuyển ngay sang rà soát để xác nhận. | Chú ý ngay tới phần cảnh báo khả năng trùng công việc và nhắc hậu quả để kiểm tra kỹ hơn. |
| Điểm dừng trên 3 giây | Dừng > 3 giây vì chưa tìm thấy khu vực phân việc nằm ở đâu. | Không có. | Không có. |
| Mở hoặc bỏ qua nguồn | Bỏ qua tab Tin nhắn. | Bỏ qua tab Tin nhắn. | Bỏ qua tab Tin nhắn. |
| Hiểu sai tác dụng | Không bị hiểu sai. | Không bị hiểu sai. | Hiểu nhầm trợ lý AI tự chốt chia việc cứng thay vì chỉ dừng ở mức đề xuất chờ từng thành viên duyệt. |
| Số lần cần trợ giúp và câu hỏi | 0 lần. | 0 lần. | 1 lần — hỏi lại: *"Có khả năng nào AI đưa ra gợi ý công việc giống nhau giữa các thành viên không?"* |
| Cách sửa hoặc phục hồi | Không dùng nút sửa/hoàn tác. | Không dùng nút sửa/hoàn tác. | Sau khi được làm rõ cơ chế duyệt lại đề xuất thì không cần bấm sửa hay hoàn tác thêm. |

**Phương án được chọn và đánh đổi người thử chấp nhận:** Chọn **Option C**, chấp nhận giao diện có phần rườm rà hơn Option B để đổi lấy khả năng phát hiện sớm phần việc chưa rõ người nhận và phân tích nguy cơ trùng lặp/mâu thuẫn giữa các thành viên. Tuy nhiên người thử vẫn cân nhắc Option B vì gọn hơn nếu cuộc họp dài và đông người.

**Hành vi quan sát được (Observed):**
- Ở **Option A**, người thử dừng hơn 3 giây ngay bước đầu vì không xác định được vị trí nhập/phân việc.
- Ở **cả A, B và C**, người thử đều bỏ qua tab **Tin nhắn**, tập trung trực tiếp vào màn hình danh sách việc sau họp.
- Ở **Option B**, người thử thao tác trôi chảy, không dừng > 3 giây và không cần trợ giúp.
- Ở **Option C**, người thử phản ứng chú ý ngay với cảnh báo trùng việc/mâu thuẫn nhưng đặt 1 câu hỏi kiểm chứng về rủi ro AI gợi ý trùng đầu việc cho nhiều người khi họp dài, đồng thời tự so sánh trực tiếp công cụ với **NotebookLM** *(dữ kiện phản chứng — Counter-evidence)*.

**Lời người thử (nguyên văn):**
> “Tôi thấy cái C khá Ok, nó có thể hiểu hơn về những chỗ chưa có người nhận rõ ràng, tuy nhiên là có khi nào mà ai nó cũng đưa ra gợi ý công việc giống nhau không, nếu cuộc họp dài nhiều người mà gặp lỗi việc xác nhận lại là cũng hơi khó ,cũng được, đưa ra gợi ý để các thành viên có thể xem lại rồi duyệt hoặc thắc mắc ngay , phân tích những phần có thể mâu thuẫn khá ok, tuy nhiên dùng cái B thì cũng ổn đỡ rườm rà cũng được , nói chung cũng khá ổn tuy nhiên để mà dùng thì dùng notebookLM vẫn ok hơn nhiều kkk.”

**Diễn giải của người điều phối (Interpreted):**
- Người nhận việc ngại gánh nặng khởi tạo từ đầu của **Option A** (tự tìm chỗ nhập và điền thủ công), nên phản hồi tích cực hơn hẳn khi AI đã dựng sẵn danh sách ở **B** và **C**.
- Giá trị khiến người thử nghiêng về **Option C** không phải là "tóm tắt cuộc họp", mà là **phát hiện chỗ chưa có người nhận rõ ràng và cảnh báo mâu thuẫn/trùng lặp** trước khi bắt tay làm. Tuy vậy, nỗi lo lớn nhất của họ là khi họp dài và đông người, nếu AI gợi ý nhầm/trùng thì khâu đi rà duyệt lại toàn bộ bảng C sẽ rườm rà hơn độ gọn của **B**.
- **Tín hiệu cảnh báo (Counter-evidence):** Việc người thử vẫn cho rằng *NotebookLM* dùng ổn hơn chứng tỏ nếu sản phẩm chỉ dừng ở tóm tắt biên bản/gợi ý việc chung chung thì khó thắng công cụ sẵn có; lợi thế sống còn phải nằm ở **khả năng đối chiếu chéo phạm vi giữa các thành viên và chốt ranh giới trùng việc với độ chính xác, trích dẫn rõ ràng**.

**Điều cần thay đổi hoặc kiểm tra tiếp (Decided & Still Unproven):**
- **Đề xuất thay đổi (Next Change từ phiên này):** Giữ năng lực phát hiện điểm chưa rõ người nhận & cảnh báo trùng lặp của **Option C**, nhưng **tinh giản luồng thao tác gọn như Option B** (chỉ đẩy nổi bật các mục có nguy cơ trùng/mâu thuẫn để duyệt nhanh thay vì bắt kiểm toàn bộ danh sách dài, và hiển thị rõ ràng cơ chế tránh gán trùng giữa các thành viên kèm trích dẫn chính xác hơn).
- **Điều chưa chứng minh được (Still Unproven):** Với một cuộc họp thực tế kéo dài 30–60 phút có nhiều thành viên cùng tham gia, liệu phiên bản C rút gọn này có đủ nhanh, đủ chính xác và đủ giá trị khác biệt để người học ưu tiên dùng thay vì *NotebookLM* hay không.
