# Phiếu thiết kế · Meeting notes

Nguồn quyết định thiết kế: bản `options.md` nhóm đã chốt trong thư mục prototype Option C của lab ngày 17.

<a id="chang-1"></a>

## Chặng 1 — Khoá giả thuyết

**Insight làm điểm tựa.** Một thành viên nhớ được hạn gắn với buổi mentor nhưng làm lẫn việc với bạn khác dù nhóm đã nhắc lại phân công. Vì vậy, prototype đặt người dùng vào lúc chuẩn bị làm và yêu cầu xác định phạm vi bàn giao. Hướng này kế thừa phần thu hẹp giả thuyết ở mục 3.4 của README ngày 17. Repo dùng mục này để tổng hợp tín hiệu và không có tệp mang tên Insight Summary riêng. [README ngày 17, mục 2.7, 3 và 3.4](https://github.com/missher03/K5-Track1-Day17-muoi7#readme)

| Phiên ngày 17 | Bằng chứng và ý nghĩa đối với thiết kế |
| --- | --- |
| Quốc · thành viên nhận việc | Mục 3.3 ghi lời người tham gia “tóm tắt đi tóm tắt lại mấy lần”. Trong phiếu gốc: “Thật ra mình cũng không nhớ lắm đâu, lúc làm mình làm lẫn cả việc của người khác”. Theo lời kể, nhóm mất thêm hai ngày và một người phải chờ. Đây là bằng chứng trực tiếp cho việc thử đối chiếu phạm vi. [Phiếu Quốc](https://github.com/missher03/K5-Track1-Day17-muoi7/blob/HEAD/interview/2A202603864-notes.md) |
| Tuấn · thành viên nhận việc | Người tham gia mở Sheet phân công hằng ngày. Việc kiểm tra lại đã là thói quen của ít nhất một người; cần để họ có thể tự tra nguồn trong cả ba phương án. [Phiếu Tuấn](https://github.com/missher03/K5-Track1-Day17-muoi7/blob/HEAD/interview/2A202604121-notes.md) |
| Thắng · nhóm trưởng | Người tham gia kể phải sửa lại khi các phần không ăn khớp. Đây là góc nhìn của người ghép bài, gợi ý một nguyên nhân khác là hiểu sai yêu cầu đầu ra. [Phiếu Thắng](https://github.com/missher03/K5-Track1-Day17-muoi7/blob/HEAD/interview/2A202604076-notes.md) |

### Hypothesis Problem hoàn chỉnh

**Situation:** Sau một buổi họp online có nhiều thảo luận và phân công đầu việc.

**User:** Thành viên nhận việc trong nhóm đang thực hiện dự án.

**Job:** Xác định đúng việc cần làm, phạm vi trách nhiệm, cách đầu việc kết nối với phần việc của người khác và hạn hoàn thành.

**Barrier:** Thông tin phân công đã tồn tại trong Sheet hoặc biên bản, nhưng thành viên không ghi nhận lại hoặc không tra cứu đúng lúc, dẫn đến không thể xác nhận rõ phạm vi và deadline.

**Consequence:** Nhớ nhầm hoặc làm trùng/lệch phạm vi, buộc làm lại, làm chậm đồng đội và trễ tiến độ.

**Phát biểu cuối:**

> Khi kết thúc một buổi họp online nhiều thảo luận và quay lại làm việc, thành viên nhận việc gặp khó khăn trong việc xác nhận đúng phạm vi và deadline của đầu việc mình phụ trách, bởi thông tin phân công đã tồn tại nhưng chưa được ghi nhận lại hoặc tham chiếu đúng lúc, dẫn đến làm trùng/lệch phần việc, làm lại, chậm tiến độ và ảnh hưởng đến đồng đội.

### Insight điểm tựa

Vấn đề không chỉ là thiếu biên bản. Đó là thông tin phân công chưa được người nhận việc xác nhận lại hoặc tra cứu trong ngữ cảnh bắt tay làm.

### Ẩn số cần buổi prototype trả lời

1. Người dùng có hiểu rõ phần việc và phạm vi của mình ngay khi bắt đầu làm không?
2. Cơ chế nào giúp họ phát hiện sai lệch hoặc trùng việc trước khi bắt tay làm?
3. Người hay AI nên giữ quyền xác nhận cuối cùng trong việc chốt phạm vi và deadline?
4. Người dùng có tin và dùng được thông tin đối chiếu khi đã có Sheet/biên bản sẵn không?

### Gate 1

Hypothesis Problem đã đủ 5 thành tố: Situation, User, Job, Barrier và Consequence.

## Chặng 2 — Ba Solution Options

Ba option cùng giải quyết Hypothesis Problem trên và cùng phục vụ cùng một target user.

### Comparison Contract — Thành phần bất biến

| Thành phần | Quyết định chung |
|---|---|
| Target User | Thành viên nhận việc trong một nhóm dự án 4 người |
| Situation | Sau buổi họp online vừa chốt việc, người dùng quay lại làm việc |
| Task | Xác định việc cần làm, phạm vi, deadline và phụ thuộc giữa các thành viên |
| Desired Outcome | Người dùng bắt đầu đúng đầu việc, không làm trùng/lệch phạm vi và biết được deadline cùng điểm phụ thuộc |
| Content / Data Fixture | Nhóm 4 người chuẩn bị nộp Gate 3 sau 3 ngày; người dùng được giao tối ưu luồng AI, tối ưu tốc độ phản hồi chatbot và làm mượt giao diện; điểm phụ thuộc là phần luồng AI cần hoàn thành trước khi kiểm thử chatbot |

### Option A — Bảng xác nhận chung

- **Nguồn trong Parking Lot:** Action Log dùng chung.
- **Cơ chế:** Người dùng tự ghi dòng công việc; nhóm đọc lại và xác nhận owner, phạm vi, deadline và phụ thuộc.
- **Người dùng làm:** Tạo và chỉnh dữ liệu phân công; xác nhận trùng/lệch với người khác.
- **AI làm:** Không can thiệp.
- **Trigger:** Người dùng chủ động mở/bắt đầu tại buổi họp hoặc ngay sau họp.
- **Trade-off:** Kiểm soát cao và nhất quán ngay tại lúc họp; đổi lại cần thời gian, kỷ luật ghi chép và sự tham gia của cả nhóm.
- **Mức tự trị:** Thấp — User-led.

### Option B — Personal Action Card

- **Nguồn trong Parking Lot:** AI trích xuất thẻ việc cá nhân.
- **Cơ chế:** AI tạo bản nháp thẻ công việc cá nhân; người dùng rà soát, chỉnh sửa và xác nhận.
- **Người dùng làm:** Xem thẻ; sửa owner, phạm vi, deadline và phụ thuộc; xác nhận hoặc từ chối.
- **AI làm:** Phác thảo thẻ, gợi ý yêu cầu và đánh dấu điểm chưa rõ.
- **Trigger:** AI tạo thẻ sau họp; người dùng chủ động mở thẻ.
- **Trade-off:** Giảm tải ghi chép; đổi lại người dùng phải kiểm chứng bản nháp và tốn thời gian chỉnh sửa.
- **Mức tự trị:** Trung bình — Co-creation.

### Option C — AI đề xuất phân công

- **Nguồn trong Parking Lot:** AI trích xuất danh sách việc, bối cảnh và deadline.
- **Cơ chế:** AI chủ động quét ngữ cảnh họp, đề xuất owner, deadline, phạm vi và phụ thuộc; người dùng phê duyệt.
- **Người dùng làm:** Duyệt, sửa, từ chối từng đề xuất hoặc nhập thủ công.
- **AI làm:** Trích xuất phân công, phát hiện khả năng trùng/lệch và cảnh báo phần chưa chắc chắn.
- **Trigger:** Hệ thống bắt đầu sau khi cuộc họp kết thúc.
- **Trade-off:** Ít thao tác và phát hiện sai lệch sớm; đổi lại người dùng phải tin và kiểm chứng kết quả AI.
- **Mức tự trị:** Cao — AI-initiated with review.

### Distance Check

- **A khác B:** A để con người tạo và xác nhận phân công; B để AI tạo bản nháp trước.
- **B khác C:** B chờ người dùng chủ động xem thẻ; C chủ động quét và đề xuất sau họp.
- **A khác C:** A không sử dụng AI và để con người nắm quyền ghi nhận hoàn toàn; C tự động hóa trích xuất và để con người giám sát/phê duyệt.

### Gate 2

Ba phương án phục vụ cùng target user, situation, task và desired outcome.

Chúng khác nhau về cơ chế và quyền lực:

- A — Người làm và xác nhận.
- B — Người + AI cộng tác.
- C — AI chủ động đề xuất, người duyệt.

## Chặng 3 — Human–AI Design Pass

Điểm tương tác then chốt chung:

> Người dùng xác nhận “Việc – phạm vi – người phụ trách – deadline – phụ thuộc” trước khi bắt đầu làm.

### Human–AI Decision Table

| Trụ cột | Option A | Option B | Option C |
|---|---|---|---|
| Expectation | Không dùng AI. Giao diện nêu rõ người dùng và nhóm phải tự ghi, đối chiếu và xác nhận. Hệ thống chỉ lưu trạng thái đã xác nhận/chưa xác nhận. | AI tạo bản nháp thẻ cá nhân, không xác nhận công việc thay người dùng. AI có thể thiếu ngữ cảnh, nhầm owner hoặc phạm vi. | AI chủ động đề xuất owner, deadline, phạm vi và phụ thuộc, nhưng không thay người chốt phân công. Giao diện cảnh báo AI có thể nhầm nếu dữ liệu họp mơ hồ. |
| Role & Agency | AI: **Don’t Act**. Người dùng tạo dòng việc, ghi owner/phạm vi/deadline và xác nhận read-back. Nhóm giữ quyền quyết định cuối. | AI: **Ask**. AI đề xuất thẻ nháp. Người dùng sửa và bấm xác nhận. Không lưu trạng thái cuối trước khi người dùng phê duyệt. | AI: **Ask**. AI chủ động đề xuất và cảnh báo trùng/lệch. Không tự gán việc, gửi thông báo hoặc lưu phân công cuối khi chưa được duyệt. |
| Evidence | Không có đầu ra AI. Mỗi dòng hiển thị người nhập, trạng thái xác nhận và nội dung đã thống nhất. Dữ liệu mâu thuẫn được đánh dấu “Cần nhóm xác nhận”. | Thẻ hiển thị trích dẫn ngắn hoặc mốc thời gian trong cuộc họp cho từng đề xuất. Trường không xác định rõ được gắn nhãn “Chưa chắc”, không dùng đoán mù. | Mỗi đề xuất hiển thị nguồn trích dẫn, owner/deadline AI nhận ra và mức độ tin cậy. Khi dữ liệu mơ hồ, hiển thị cảnh báo viền vàng và câu hỏi cần người dùng quyết định. |
| Control & Recovery | Người dùng chỉnh trực tiếp, thêm/xóa owner, đánh dấu giải quyết điểm mâu thuẫn và hoàn tác xác nhận. Nếu chưa thống nhất, giữ phiên bản chưa chốt thay vì xóa dữ liệu. | Sửa từng trường, từ chối câu đề xuất, bỏ thẻ, hoàn tác bản nháp và quay về dữ liệu đã lưu trước đó. | Duyệt/từ chối từng đề xuất, sửa owner/deadline/phạm vi, hoàn tác sau khi duyệt và chuyển sang nhập thủ công. Mọi thay đổi AI chỉ áp dụng sau xác nhận. |

### Quy tắc Act / Ask / Don’t Act

- **Option A — Don’t Act:** Không có AI can thiệp vào phân công.
- **Option B — Ask:** AI chỉ tạo bản nháp; người dùng giữ quyền xác nhận cuối.
- **Option C — Ask:** AI chủ động phát hiện và đề xuất; không tự gán, gửi hoặc lưu phân công cuối.

### Minh chứng và độ bất định

- Mỗi đề xuất AI phải dẫn đến đoạn trích dẫn nguồn cụ thể.
- Thông tin có độ tin cậy trung bình hoặc thấp phải hiển thị cảnh báo.
- Không gán owner/deadline nếu dữ liệu họp chưa rõ.
- Dữ liệu mơ hồ được hỏi lại người dùng thay vì đoán.

### Kiểm soát và phục hồi

Các option đều cần ít nhất một con đường quay lại:

- Preview kết quả trước khi xác nhận.
- Edit nội dung tại chỗ.
- Reject/Dismiss đề xuất.
- Undo/hoàn tác thao tác.
- Không xóa dữ liệu đã làm trước đó.
- Khi AI sai hoặc không thể xử lý, người dùng quay về nhập thủ công.

## Dữ liệu và phản hồi

Ba prototype không triển khai ghi nhớ sở thích hoặc học hỏi từ phản hồi.

- Like/Dislike, nếu có, chỉ đánh dấu chất lượng đề xuất trong phiên thử nghiệm.
- Phản hồi không tự thay đổi AI trong thời gian thực.
- Nếu cần lưu phản hồi, dữ liệu chỉ dùng trong buổi lab và được xóa sau buổi test.
- Không nạp dữ liệu cá nhân ngoài data fixture chung.

## Gate 3

- Cả ba option đã phân rạch ròi người làm — AI làm.
- Mức tự trị cân xứng với hậu quả rủi ro: option C dùng **Ask** thay vì tự động gán.
- Người dùng có Preview, Edit, Reject và Undo.
- Nếu AI sai, dữ liệu ban đầu vẫn được giữ và người dùng có thể quay về nhập thủ công.


## Dữ liệu triển khai Chặng 4

A, B và C dùng chung khung giao diện và cùng một cuộc họp khoảng 2,5 phút, giữ nguyên văn bốn lượt lời đã chốt ([prototype/README.md](prototype/README.md)). Lan là nhóm trưởng, An kiểm thử chatbot, Bình ghép báo cáo. Phạm vi giao diện giữa người thử và An còn mở; mọi phương án dùng hạn Gate 3 sau ba ngày. A cần kế thừa cùng bối cảnh, nhiệm vụ và lời họp khi dựng.
